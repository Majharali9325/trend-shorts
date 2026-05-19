import Common "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type Video = {
    id : Common.VideoId;
    var title : Text;
    var description : Text;
    var videoUrl : Text;
    videoBlob : Storage.ExternalBlob;
    thumbnailBlob : ?Storage.ExternalBlob;
    creatorId : Common.UserId;
    duration : Nat; // seconds
    var likeCount : Nat;
    var commentCount : Nat;
    var shareCount : Nat;
    var isDeleted : Bool;
    createdAt : Common.Timestamp;
  };

  public type VideoView = {
    id : Common.VideoId;
    title : Text;
    description : Text;
    videoUrl : Text;
    videoBlob : Storage.ExternalBlob;
    thumbnailBlob : ?Storage.ExternalBlob;
    creatorId : Common.UserId;
    duration : Nat;
    likeCount : Nat;
    commentCount : Nat;
    shareCount : Nat;
    createdAt : Common.Timestamp;
  };

  public type CreateVideoArgs = {
    title : Text;
    description : Text;
    videoUrl : Text;
    videoBlob : Storage.ExternalBlob;
    thumbnailBlob : ?Storage.ExternalBlob;
    duration : Nat;
  };
};
