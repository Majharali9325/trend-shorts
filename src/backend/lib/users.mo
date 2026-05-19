import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Common "../types/common";
import Types "../types/users";

module {
  // Build the composite follow key
  func followKey(followerId : Common.UserId, targetId : Common.UserId) : Text {
    followerId.toText() # ":" # targetId.toText()
  };

  public func toView(u : Types.UserProfile) : Types.UserProfileView {
    {
      id = u.id;
      displayName = u.displayName;
      username = u.username;
      bio = u.bio;
      avatarBlob = u.avatarBlob;
      followerCount = u.followerCount;
      followingCount = u.followingCount;
      isBanned = u.isBanned;
      joinedAt = u.joinedAt;
    }
  };

  public func newProfile(
    id : Common.UserId,
    displayName : Text,
    username : Text,
    now : Common.Timestamp,
  ) : Types.UserProfile {
    {
      id;
      var displayName;
      var username;
      var bio = "";
      var avatarBlob = null;
      var followerCount = 0;
      var followingCount = 0;
      var isBanned = false;
      joinedAt = now;
    }
  };

  public func searchUsers(
    profiles : Map.Map<Common.UserId, Types.UserProfile>,
    searchTerm : Text,
    offset : Nat,
    limit : Nat,
  ) : Common.Page<Types.UserProfileView> {
    let lower = searchTerm.toLower();
    let matched = profiles.entries()
      |> _.filter(func((_, p)) {
        p.displayName.toLower().contains(#text lower)
      })
      |> _.map(func((_, p)) { toView(p) })
      |> _.toArray();
    let total = matched.size();
    let start = if (offset >= total) { total } else { offset };
    let end_ = if (start + limit > total) { total } else { start + limit };
    let items = matched.values() |> _.drop(start) |> _.take(end_ - start) |> _.toArray();
    { items; nextOffset = if (end_ < total) { ?end_ } else { null } }
  };

  // Returns true if now following, false if unfollowed
  public func follow(
    follows : Map.Map<Text, Bool>,
    profiles : Map.Map<Common.UserId, Types.UserProfile>,
    followerId : Common.UserId,
    targetId : Common.UserId,
  ) : Bool {
    let key = followKey(followerId, targetId);
    let alreadyFollowing = switch (follows.get(key)) {
      case (?true) { true };
      case _ { false };
    };
    if (alreadyFollowing) {
      // unfollow
      follows.remove(key);
      switch (profiles.get(followerId)) { case (?p) { if (p.followingCount > 0) { p.followingCount -= 1 } }; case null {} };
      switch (profiles.get(targetId)) { case (?p) { if (p.followerCount > 0) { p.followerCount -= 1 } }; case null {} };
      false
    } else {
      // follow
      follows.add(key, true);
      switch (profiles.get(followerId)) { case (?p) { p.followingCount += 1 }; case null {} };
      switch (profiles.get(targetId)) { case (?p) { p.followerCount += 1 }; case null {} };
      true
    }
  };

  public func unfollow(
    follows : Map.Map<Text, Bool>,
    profiles : Map.Map<Common.UserId, Types.UserProfile>,
    followerId : Common.UserId,
    targetId : Common.UserId,
  ) : () {
    let key = followKey(followerId, targetId);
    switch (follows.get(key)) {
      case (?true) {
        follows.remove(key);
        switch (profiles.get(followerId)) { case (?p) { if (p.followingCount > 0) { p.followingCount -= 1 } }; case null {} };
        switch (profiles.get(targetId)) { case (?p) { if (p.followerCount > 0) { p.followerCount -= 1 } }; case null {} };
      };
      case _ {};
    }
  };

  public func isFollowing(
    follows : Map.Map<Text, Bool>,
    followerId : Common.UserId,
    targetId : Common.UserId,
  ) : Bool {
    switch (follows.get(followKey(followerId, targetId))) {
      case (?true) { true };
      case _ { false };
    }
  };

  public func getFollowers(
    follows : Map.Map<Text, Bool>,
    profiles : Map.Map<Common.UserId, Types.UserProfile>,
    userId : Common.UserId,
    offset : Nat,
    limit : Nat,
  ) : Common.Page<Types.UserProfileView> {
    let suffix = ":" # userId.toText();
    let followerIds = follows.entries()
      |> _.filter(func((k, v)) { v and k.endsWith(#text suffix) })
      |> _.map(func((k, _)) {
          let parts = k.split(#char ':') |> _.toArray();
          if (parts.size() > 0) { parts[0] } else { "" }
        })
      |> _.toArray();
    let views = followerIds.values()
      |> _.filterMap(func(idText) {
          switch (profiles.entries() |> _.find(func((pid, _)) { pid.toText() == idText })) {
            case (?(_, p)) { ?toView(p) };
            case null { null };
          }
        })
      |> _.toArray();
    let total = views.size();
    let start = if (offset >= total) { total } else { offset };
    let end_ = if (start + limit > total) { total } else { start + limit };
    let items = views.values() |> _.drop(start) |> _.take(end_ - start) |> _.toArray();
    { items; nextOffset = if (end_ < total) { ?end_ } else { null } }
  };

  public func getFollowing(
    follows : Map.Map<Text, Bool>,
    profiles : Map.Map<Common.UserId, Types.UserProfile>,
    userId : Common.UserId,
    offset : Nat,
    limit : Nat,
  ) : Common.Page<Types.UserProfileView> {
    let prefix = userId.toText() # ":";
    let followingIds = follows.entries()
      |> _.filter(func((k, v)) { v and k.startsWith(#text prefix) })
      |> _.map(func((k, _)) {
          let parts = k.split(#char ':') |> _.toArray();
          if (parts.size() > 1) { parts[1] } else { "" }
        })
      |> _.toArray();
    let views = followingIds.values()
      |> _.filterMap(func(idText) {
          switch (profiles.entries() |> _.find(func((pid, _)) { pid.toText() == idText })) {
            case (?(_, p)) { ?toView(p) };
            case null { null };
          }
        })
      |> _.toArray();
    let total = views.size();
    let start = if (offset >= total) { total } else { offset };
    let end_ = if (start + limit > total) { total } else { start + limit };
    let items = views.values() |> _.drop(start) |> _.take(end_ - start) |> _.toArray();
    { items; nextOffset = if (end_ < total) { ?end_ } else { null } }
  };
};
