import Map "mo:core/Map";
import Common "../types/common";
import Time "mo:core/Time";

module {
  // ─── Converters ───

  public func reportToView(r : Common.Report) : Common.ReportView {
    {
      id = r.id;
      reporterId = r.reporterId;
      targetType = r.targetType;
      targetId = r.targetId;
      reason = r.reason;
      status = r.status;
      adminNote = r.adminNote;
      createdAt = r.createdAt;
    }
  };

  public func warningToView(w : Common.UserWarning) : Common.UserWarningView {
    {
      id = w.id;
      userId = w.userId;
      message = w.message;
      issuedAt = w.issuedAt;
      isRead = w.isRead;
    }
  };

  // ─── Report helpers ───

  public func fileReport(
    reports : Map.Map<Common.ReportId, Common.Report>,
    state : { var nextReportId : Nat },
    reporterId : Common.UserId,
    targetType : { #user; #video },
    targetId : Text,
    reason : Text,
  ) : Common.ReportView {
    let id = state.nextReportId;
    state.nextReportId += 1;
    let report : Common.Report = {
      id;
      reporterId;
      targetType;
      targetId;
      reason;
      var status = #open;
      var adminNote = "";
      createdAt = Time.now();
    };
    reports.add(id, report);
    reportToView(report)
  };

  public func listReports(
    reports : Map.Map<Common.ReportId, Common.Report>,
    offset : Nat,
    limit : Nat,
  ) : Common.Page<Common.ReportView> {
    let all = reports.entries()
      |> _.map(func((_, r)) { reportToView(r) })
      |> _.toArray();
    let total = all.size();
    let start = if (offset >= total) { total } else { offset };
    let end_ = if (start + limit > total) { total } else { start + limit };
    let items = all.values() |> _.drop(start) |> _.take(end_ - start) |> _.toArray();
    { items; nextOffset = if (end_ < total) { ?end_ } else { null } }
  };

  public func resolveReport(
    reports : Map.Map<Common.ReportId, Common.Report>,
    reportId : Common.ReportId,
    adminNote : Text,
  ) : () {
    switch (reports.get(reportId)) {
      case (?r) {
        r.status := #resolved;
        r.adminNote := adminNote;
      };
      case null {};
    }
  };

  public func dismissReport(
    reports : Map.Map<Common.ReportId, Common.Report>,
    reportId : Common.ReportId,
    adminNote : Text,
  ) : () {
    switch (reports.get(reportId)) {
      case (?r) {
        r.status := #dismissed;
        r.adminNote := adminNote;
      };
      case null {};
    }
  };

  // ─── Warning helpers ───

  public func sendWarning(
    warnings : Map.Map<Common.WarningId, Common.UserWarning>,
    state : { var nextWarningId : Nat },
    userId : Common.UserId,
    message : Text,
    issuedAt : Common.Timestamp,
  ) : Common.UserWarningView {
    let id = state.nextWarningId;
    state.nextWarningId += 1;
    let warning : Common.UserWarning = {
      id;
      userId;
      message;
      issuedAt;
      var isRead = false;
    };
    warnings.add(id, warning);
    warningToView(warning)
  };

  public func getUserWarnings(
    warnings : Map.Map<Common.WarningId, Common.UserWarning>,
    userId : Common.UserId,
  ) : [Common.UserWarningView] {
    warnings.entries()
      |> _.filter(func((_, w)) { w.userId == userId })
      |> _.map(func((_, w)) { warningToView(w) })
      |> _.toArray()
  };

  public func markWarningRead(
    warnings : Map.Map<Common.WarningId, Common.UserWarning>,
    warningId : Common.WarningId,
    userId : Common.UserId,
  ) : () {
    switch (warnings.get(warningId)) {
      case (?w) {
        if (w.userId == userId) { w.isRead := true };
      };
      case null {};
    }
  };

  // ─── Dashboard ───

  public func getDashboardStats(
    profileCount : Nat,
    videoCount : Nat,
    reports : Map.Map<Common.ReportId, Common.Report>,
  ) : Common.AdminDashboardStats {
    let totalReports = reports.size();
    var openReports : Nat = 0;
    for ((_, r) in reports.entries()) {
      if (r.status == #open) { openReports += 1 };
    };
    {
      totalUsers = profileCount;
      totalVideos = videoCount;
      totalReports;
      openReports;
    }
  };

  // ─── Announcements ───

  public func createAnnouncement(
    announcements : Map.Map<Common.AnnouncementId, Common.Announcement>,
    state : { var nextAnnouncementId : Nat },
    title : Text,
    message : Text,
    createdAt : Common.Timestamp,
    sentBy : Common.UserId,
  ) : Common.Announcement {
    let id = state.nextAnnouncementId;
    state.nextAnnouncementId += 1;
    let ann : Common.Announcement = { id; title; message; createdAt; sentBy };
    announcements.add(id, ann);
    ann
  };

  public func listAnnouncements(
    announcements : Map.Map<Common.AnnouncementId, Common.Announcement>,
    offset : Nat,
    limit : Nat,
  ) : Common.Page<Common.Announcement> {
    let all = announcements.entries()
      |> _.map(func((_, a)) { a })
      |> _.toArray();
    let total = all.size();
    let start = if (offset >= total) { total } else { offset };
    let end_ = if (start + limit > total) { total } else { start + limit };
    let items = all.values() |> _.drop(start) |> _.take(end_ - start) |> _.toArray();
    { items; nextOffset = if (end_ < total) { ?end_ } else { null } }
  };
};
