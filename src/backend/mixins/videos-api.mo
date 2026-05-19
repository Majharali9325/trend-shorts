import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import VTypes "../types/videos";
import STypes "../types/social";
import VideosLib "../lib/videos";
import SocialLib "../lib/social";
import Prim "mo:prim";

mixin (
  accessControlState : AccessControl.AccessControlState,
  videos : Map.Map<Common.VideoId, VTypes.Video>,
  likes : Map.Map<Text, Bool>,
  notifications : Map.Map<Common.NotificationId, STypes.Notification>,
  state : { var nextVideoId : Nat; var nextNotifId : Nat },
) {
  // ─── Feed ───
  public query ({ caller }) func getHomeFeed(offset : Nat, limit : Nat) : async Common.Page<VTypes.VideoView> {
    VideosLib.homeFeed(videos, offset, limit)
  };

  public query ({ caller }) func getUserFeed(userId : Common.UserId, offset : Nat, limit : Nat) : async Common.Page<VTypes.VideoView> {
    VideosLib.userFeed(videos, userId, offset, limit)
  };

  // ─── Video CRUD ───
  public shared ({ caller }) func uploadVideo(args : VTypes.CreateVideoArgs) : async Common.VideoId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let id = state.nextVideoId;
    state.nextVideoId += 1;
    let video = VideosLib.newVideo(id, args, caller, Time.now());
    videos.add(id, video);
    // Derive the permanent gateway URL from the blob hash and update the stored record
    let canisterId = Prim.getSelfPrincipal<system>();
    let permanentUrl = VideosLib.buildBlobUrl(canisterId, video.videoBlob);
    video.videoUrl := permanentUrl;
    id
  };

  public query ({ caller }) func getVideo(videoId : Common.VideoId) : async ?VTypes.VideoView {
    switch (videos.get(videoId)) {
      case (?v) {
        if (v.isDeleted) { null } else { ?VideosLib.toView(v) }
      };
      case null { null };
    }
  };

  // ─── Engagement ───
  public shared ({ caller }) func toggleLike(videoId : Common.VideoId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let nowLiked = VideosLib.toggleLike(likes, videos, caller, videoId);
    // Create notification if liked (not when unliked)
    if (nowLiked) {
      switch (videos.get(videoId)) {
        case (?v) {
          if (v.creatorId != caller) {
            let notifId = state.nextNotifId;
            state.nextNotifId += 1;
            let notif = SocialLib.newNotification(
              notifId, v.creatorId, caller,
              #like { videoId }, Time.now()
            );
            notifications.add(notifId, notif);
          };
        };
        case null {};
      };
    };
    nowLiked
  };

  public query ({ caller }) func isLiked(videoId : Common.VideoId) : async Bool {
    VideosLib.isLiked(likes, caller, videoId)
  };

  public shared ({ caller }) func shareVideo(videoId : Common.VideoId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    VideosLib.incrementShare(videos, videoId);
  };

  // ─── Delete ───
  public shared ({ caller }) func deleteMyVideo(videoId : Common.VideoId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (videos.get(videoId)) {
      case (?v) {
        if (v.creatorId != caller) { Runtime.trap("Not your video") };
        v.isDeleted := true;
      };
      case null { Runtime.trap("Video not found") };
    }
  };

};
