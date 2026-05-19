module {
  public type UserId = Principal;
  public type Timestamp = Int;
  public type VideoId = Nat;
  public type CommentId = Nat;
  public type NotificationId = Nat;
  public type ReportId = Nat;
  public type WarningId = Nat;
  public type AnnouncementId = Nat;
  public type Page<T> = { items : [T]; nextOffset : ?Nat };

  public type Report = {
    id : ReportId;
    reporterId : UserId;
    targetType : { #user; #video };
    targetId : Text;
    reason : Text;
    var status : { #open; #resolved; #dismissed };
    var adminNote : Text;
    createdAt : Timestamp;
  };

  // Shared (API) view of Report — no mutable fields
  public type ReportView = {
    id : ReportId;
    reporterId : UserId;
    targetType : { #user; #video };
    targetId : Text;
    reason : Text;
    status : { #open; #resolved; #dismissed };
    adminNote : Text;
    createdAt : Timestamp;
  };

  public type UserWarning = {
    id : WarningId;
    userId : UserId;
    message : Text;
    issuedAt : Timestamp;
    var isRead : Bool;
  };

  // Shared (API) view of UserWarning — no mutable fields
  public type UserWarningView = {
    id : WarningId;
    userId : UserId;
    message : Text;
    issuedAt : Timestamp;
    isRead : Bool;
  };

  public type AdminDashboardStats = {
    totalUsers : Nat;
    totalVideos : Nat;
    totalReports : Nat;
    openReports : Nat;
  };

  public type Announcement = {
    id : AnnouncementId;
    title : Text;
    message : Text;
    createdAt : Timestamp;
    sentBy : UserId;
  };
};
