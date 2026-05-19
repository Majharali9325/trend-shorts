import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Common "types/common";
import UTypes "types/users";
import VTypes "types/videos";
import STypes "types/social";
import UsersMixin "mixins/users-api";
import VideosMixin "mixins/videos-api";
import SocialMixin "mixins/social-api";
import AdminMixin "mixins/admin-api";



actor {
  // ─── Extensions ───
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinObjectStorage();

  // ─── Shared counter state ───
  let state = {
    var nextVideoId : Nat = 0;
    var nextCommentId : Nat = 0;
    var nextNotifId : Nat = 0;
  };

  // ─── Admin counter state ───
  let adminState = {
    var nextReportId : Nat = 0;
    var nextWarningId : Nat = 0;
    var nextAnnouncementId : Nat = 0;
  };

  // ─── Domain state ───
  // profiles: principalId -> UserProfile
  let profiles = Map.empty<Common.UserId, UTypes.UserProfile>();
  // follows: "followerId:followedId" -> Bool
  let follows = Map.empty<Text, Bool>();
  let videos = Map.empty<Common.VideoId, VTypes.Video>();
  // likes: "userId:videoId" -> Bool
  let likes = Map.empty<Text, Bool>();
  let comments = Map.empty<Common.CommentId, STypes.Comment>();
  let notifications = Map.empty<Common.NotificationId, STypes.Notification>();
  // reports/warnings/announcements
  let reports = Map.empty<Common.ReportId, Common.Report>();
  let warnings = Map.empty<Common.WarningId, Common.UserWarning>();
  let announcements = Map.empty<Common.AnnouncementId, Common.Announcement>();

  // ─── Mixins ───
  include UsersMixin(accessControlState, profiles, follows);
  include VideosMixin(accessControlState, videos, likes, notifications, state);
  include SocialMixin(accessControlState, comments, videos, notifications, state);
  include AdminMixin(accessControlState, profiles, videos, reports, warnings, announcements, adminState);
};

