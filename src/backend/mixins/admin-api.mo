import Map "mo:core/Map";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import UTypes "../types/users";
import VTypes "../types/videos";
import UsersLib "../lib/users";
import VideosLib "../lib/videos";
import ReportsLib "../lib/reports";

mixin (
  accessControlState : AccessControl.AccessControlState,
  profiles : Map.Map<Common.UserId, UTypes.UserProfile>,
  videos : Map.Map<Common.VideoId, VTypes.Video>,
  reports : Map.Map<Common.ReportId, Common.Report>,
  warnings : Map.Map<Common.WarningId, Common.UserWarning>,
  announcements : Map.Map<Common.AnnouncementId, Common.Announcement>,
  adminState : {
    var nextReportId : Nat;
    var nextWarningId : Nat;
    var nextAnnouncementId : Nat;
  },
) {
  public shared ({ caller }) func adminListUsers(offset : Nat, limit : Nat) : async Common.Page<UTypes.UserProfileView> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    let all = profiles.entries()
      |> _.map(func((_, p)) { UsersLib.toView(p) })
      |> _.toArray();
    let total = all.size();
    let start = if (offset >= total) { total } else { offset };
    let end_ = if (start + limit > total) { total } else { start + limit };
    let items = all.values() |> _.drop(start) |> _.take(end_ - start) |> _.toArray();
    { items; nextOffset = if (end_ < total) { ?end_ } else { null } }
  };

  public shared ({ caller }) func adminBanUser(userId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    switch (profiles.get(userId)) {
      case (?p) { p.isBanned := true };
      case null { Runtime.trap("User not found") };
    }
  };

  public shared ({ caller }) func adminUnbanUser(userId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    switch (profiles.get(userId)) {
      case (?p) { p.isBanned := false };
      case null { Runtime.trap("User not found") };
    }
  };

  public shared ({ caller }) func adminPromoteUser(userId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    AccessControl.assignRole(accessControlState, caller, userId, #admin);
  };

  public shared ({ caller }) func adminDemoteUser(userId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    AccessControl.assignRole(accessControlState, caller, userId, #user);
  };

  public shared ({ caller }) func adminListVideos(offset : Nat, limit : Nat) : async Common.Page<VTypes.VideoView> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    let all = videos.entries()
      |> _.filter(func((_, v)) { not v.isDeleted })
      |> _.map(func((_, v)) { VideosLib.toView(v) })
      |> _.toArray();
    let sorted = all.sort(func(a, b) { Int.compare(b.createdAt, a.createdAt) });
    let total = sorted.size();
    let start = if (offset >= total) { total } else { offset };
    let end_ = if (start + limit > total) { total } else { start + limit };
    let items = sorted.values() |> _.drop(start) |> _.take(end_ - start) |> _.toArray();
    { items; nextOffset = if (end_ < total) { ?end_ } else { null } }
  };

  public shared ({ caller }) func adminDeleteVideo(videoId : Common.VideoId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    switch (videos.get(videoId)) {
      case (?v) { v.isDeleted := true };
      case null { Runtime.trap("Video not found") };
    }
  };

  public shared ({ caller }) func adminDeleteUser(userId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    profiles.remove(userId);
  };

  public shared ({ caller }) func getDashboardStats() : async Common.AdminDashboardStats {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    ReportsLib.getDashboardStats(profiles.size(), videos.size(), reports)
  };

  public shared ({ caller }) func adminListReports(offset : Nat, limit : Nat) : async Common.Page<Common.ReportView> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    ReportsLib.listReports(reports, offset, limit)
  };

  public shared ({ caller }) func adminResolveReport(reportId : Common.ReportId, adminNote : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    ReportsLib.resolveReport(reports, reportId, adminNote)
  };

  public shared ({ caller }) func adminDismissReport(reportId : Common.ReportId, adminNote : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    ReportsLib.dismissReport(reports, reportId, adminNote)
  };

  public shared ({ caller }) func adminSendWarning(userId : Common.UserId, message : Text) : async Common.UserWarningView {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    ReportsLib.sendWarning(warnings, adminState, userId, message, Time.now())
  };

  public shared ({ caller }) func adminSendAnnouncement(title : Text, message : Text) : async Common.Announcement {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    ReportsLib.createAnnouncement(announcements, adminState, title, message, Time.now(), caller)
  };

  public shared ({ caller }) func fileReport(
    targetType : { #user; #video },
    targetId : Text,
    reason : Text,
  ) : async Common.ReportView {
    ReportsLib.fileReport(reports, adminState, caller, targetType, targetId, reason)
  };

  public query ({ caller }) func getUserWarnings() : async [Common.UserWarningView] {
    ReportsLib.getUserWarnings(warnings, caller)
  };

  public shared ({ caller }) func markWarningRead(warningId : Common.WarningId) : async () {
    ReportsLib.markWarningRead(warnings, warningId, caller)
  };

  public query func getAnnouncements(offset : Nat, limit : Nat) : async Common.Page<Common.Announcement> {
    ReportsLib.listAnnouncements(announcements, offset, limit)
  };
};
