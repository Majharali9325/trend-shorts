import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import STypes "../types/social";
import VTypes "../types/videos";
import SocialLib "../lib/social";

mixin (
  accessControlState : AccessControl.AccessControlState,
  comments : Map.Map<Common.CommentId, STypes.Comment>,
  videos : Map.Map<Common.VideoId, VTypes.Video>,
  notifications : Map.Map<Common.NotificationId, STypes.Notification>,
  state : { var nextCommentId : Nat; var nextNotifId : Nat },
) {
  // ─── Comments ───
  public shared ({ caller }) func addComment(videoId : Common.VideoId, text : Text) : async Common.CommentId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    // Verify video exists
    switch (videos.get(videoId)) {
      case (?v) {
        if (v.isDeleted) { Runtime.trap("Video not found") };
        v.commentCount += 1;
        let cid = state.nextCommentId;
        state.nextCommentId += 1;
        let comment = SocialLib.newComment(cid, videoId, caller, text, Time.now());
        comments.add(cid, comment);
        // Notify video creator
        if (v.creatorId != caller) {
          let notifId = state.nextNotifId;
          state.nextNotifId += 1;
          let notif = SocialLib.newNotification(
            notifId, v.creatorId, caller,
            #comment { videoId; commentId = cid }, Time.now()
          );
          notifications.add(notifId, notif);
        };
        cid
      };
      case null { Runtime.trap("Video not found") };
    }
  };

  public query ({ caller }) func getVideoComments(videoId : Common.VideoId, offset : Nat, limit : Nat) : async Common.Page<STypes.CommentView> {
    SocialLib.getVideoComments(comments, videoId, offset, limit)
  };

  // ─── Notifications ───
  public query ({ caller }) func getMyNotifications(offset : Nat, limit : Nat) : async Common.Page<STypes.NotificationView> {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    SocialLib.getUserNotifications(notifications, caller, offset, limit)
  };

  public query ({ caller }) func getUnreadNotificationCount() : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    SocialLib.unreadCount(notifications, caller)
  };

  public shared ({ caller }) func markNotificationRead(notifId : Common.NotificationId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    SocialLib.markNotificationRead(notifications, notifId, caller);
  };

  public shared ({ caller }) func markAllNotificationsRead() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    SocialLib.markAllNotificationsRead(notifications, caller);
  };
};
