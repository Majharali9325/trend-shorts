import Common "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type UserProfile = {
    id : Common.UserId;
    var displayName : Text;
    var username : Text;
    var bio : Text;
    var avatarBlob : ?Storage.ExternalBlob;
    var followerCount : Nat;
    var followingCount : Nat;
    var isBanned : Bool;
    joinedAt : Common.Timestamp;
  };

  // Shared (API) view — no mutable fields
  public type UserProfileView = {
    id : Common.UserId;
    displayName : Text;
    username : Text;
    bio : Text;
    avatarBlob : ?Storage.ExternalBlob;
    followerCount : Nat;
    followingCount : Nat;
    isBanned : Bool;
    joinedAt : Common.Timestamp;
  };
};
