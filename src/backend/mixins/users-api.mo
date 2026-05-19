import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Storage "mo:caffeineai-object-storage/Storage";
import Common "../types/common";
import Types "../types/users";
import UsersLib "../lib/users";
import Text "mo:core/Text";

mixin (
  accessControlState : AccessControl.AccessControlState,
  profiles : Map.Map<Common.UserId, Types.UserProfile>,
  follows : Map.Map<Text, Bool>,
) {
  // ─── Profile ───

  // Ensures a default profile exists for the caller. No-op if one already exists.
  public shared ({ caller }) func ensureProfile() : async () {
    switch (profiles.get(caller)) {
      case (?_) {};
      case null {
        let principalText = caller.toText();
        let defaultName = if (principalText.size() > 5) {
          principalText.chars() |> _.take(5) |> Text.fromIter(_) # "..."
        } else { principalText };
        let profile = UsersLib.newProfile(caller, defaultName, "", Time.now());
        profiles.add(caller, profile);
      };
    }
  };

  public shared ({ caller }) func getCallerUserProfile() : async ?Types.UserProfileView {
    switch (profiles.get(caller)) {
      case (?p) { ?UsersLib.toView(p) };
      case null {
        // Auto-create default profile on first access
        let principalText = caller.toText();
        let defaultName = if (principalText.size() > 5) {
          principalText.chars() |> _.take(5) |> Text.fromIter(_) # "..."
        } else { principalText };
        let profile = UsersLib.newProfile(caller, defaultName, "", Time.now());
        profiles.add(caller, profile);
        ?UsersLib.toView(profile)
      };
    }
  };

  public shared ({ caller }) func saveCallerUserProfile(displayName : Text, username : Text, bio : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (profiles.get(caller)) {
      case (?p) {
        p.displayName := displayName;
        p.username := username;
        p.bio := bio;
      };
      case null {
        // Create profile on first login
        let profile = UsersLib.newProfile(caller, displayName, username, Time.now());
        profiles.add(caller, profile);
      };
    }
  };

  public shared ({ caller }) func saveCallerAvatar(blob : Storage.ExternalBlob) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (profiles.get(caller)) {
      case (?p) { p.avatarBlob := ?blob };
      case null {
        let profile = UsersLib.newProfile(caller, "", "", Time.now());
        profile.avatarBlob := ?(blob : Storage.ExternalBlob);
        profiles.add(caller, profile);
      };
    }
  };

  public query ({ caller }) func getUserProfile(userId : Common.UserId) : async ?Types.UserProfileView {
    switch (profiles.get(userId)) {
      case (?p) { ?UsersLib.toView(p) };
      case null { null };
    }
  };

  // ─── Search ───
  public query ({ caller }) func searchUsers(searchTerm : Text, offset : Nat, limit : Nat) : async Common.Page<Types.UserProfileView> {
    UsersLib.searchUsers(profiles, searchTerm, offset, limit)
  };

  // ─── Follow ───
  public shared ({ caller }) func followUser(targetId : Common.UserId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    if (caller == targetId) { Runtime.trap("Cannot follow yourself") };
    // Ensure caller has a profile
    switch (profiles.get(caller)) {
      case null {
        let p = UsersLib.newProfile(caller, "", "", Time.now());
        profiles.add(caller, p);
      };
      case _ {};
    };
    ignore UsersLib.follow(follows, profiles, caller, targetId);
  };

  public shared ({ caller }) func unfollowUser(targetId : Common.UserId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    UsersLib.unfollow(follows, profiles, caller, targetId);
  };

  public query ({ caller }) func isFollowing(targetId : Common.UserId) : async Bool {
    UsersLib.isFollowing(follows, caller, targetId)
  };

  public query ({ caller }) func getFollowers(userId : Common.UserId, offset : Nat, limit : Nat) : async Common.Page<Types.UserProfileView> {
    UsersLib.getFollowers(follows, profiles, userId, offset, limit)
  };

  public query ({ caller }) func getFollowing(userId : Common.UserId, offset : Nat, limit : Nat) : async Common.Page<Types.UserProfileView> {
    UsersLib.getFollowing(follows, profiles, userId, offset, limit)
  };
};
