import Map "mo:core/Map";
import Int "mo:core/Int";
import Common "../types/common";
import STypes "../types/social";

module {
  public func toCommentView(c : STypes.Comment) : STypes.CommentView {
    {
      id = c.id;
      videoId = c.videoId;
      authorId = c.authorId;
      text = c.text;
      createdAt = c.createdAt;
    }
  };

  public func toNotifView(n : STypes.Notification) : STypes.NotificationView {
    {
      id = n.id;
      recipientId = n.recipientId;
      actorId = n.actorId;
      notifType = n.notifType;
      isRead = n.isRead;
      createdAt = n.createdAt;
    }
  };

  public func newComment(
    id : Common.CommentId,
    videoId : Common.VideoId,
    authorId : Common.UserId,
    text : Text,
    now : Common.Timestamp,
  ) : STypes.Comment {
    { id; videoId; authorId; var text; createdAt = now }
  };

  public func getVideoComments(
    comments : Map.Map<Common.CommentId, STypes.Comment>,
    videoId : Common.VideoId,
    offset : Nat,
    limit : Nat,
  ) : Common.Page<STypes.CommentView> {
    let all = comments.entries()
      |> _.filter(func((_, c)) { c.videoId == videoId })
      |> _.map(func((_, c)) { toCommentView(c) })
      |> _.toArray();
    let sorted = all.sort(func(a, b) { Int.compare(a.createdAt, b.createdAt) });
    let total = sorted.size();
    let start = if (offset >= total) { total } else { offset };
    let end_ = if (start + limit > total) { total } else { start + limit };
    let items = sorted.values() |> _.drop(start) |> _.take(end_ - start) |> _.toArray();
    { items; nextOffset = if (end_ < total) { ?end_ } else { null } }
  };

  public func newNotification(
    id : Common.NotificationId,
    recipientId : Common.UserId,
    actorId : Common.UserId,
    notifType : STypes.NotificationType,
    now : Common.Timestamp,
  ) : STypes.Notification {
    { id; recipientId; actorId; notifType; var isRead = false; createdAt = now }
  };

  public func getUserNotifications(
    notifications : Map.Map<Common.NotificationId, STypes.Notification>,
    userId : Common.UserId,
    offset : Nat,
    limit : Nat,
  ) : Common.Page<STypes.NotificationView> {
    let all = notifications.entries()
      |> _.filter(func((_, n)) {
          n.recipientId == userId
        })
      |> _.map(func((_, n)) { toNotifView(n) })
      |> _.toArray();
    // Most recent first
    let sorted = all.sort(func(a, b) { Int.compare(b.createdAt, a.createdAt) });
    let total = sorted.size();
    let start = if (offset >= total) { total } else { offset };
    let end_ = if (start + limit > total) { total } else { start + limit };
    let items = sorted.values() |> _.drop(start) |> _.take(end_ - start) |> _.toArray();
    { items; nextOffset = if (end_ < total) { ?end_ } else { null } }
  };

  public func markNotificationRead(
    notifications : Map.Map<Common.NotificationId, STypes.Notification>,
    notifId : Common.NotificationId,
    userId : Common.UserId,
  ) : () {
    switch (notifications.get(notifId)) {
      case (?n) {
        if (n.recipientId == userId) { n.isRead := true };
      };
      case null {};
    }
  };

  public func markAllNotificationsRead(
    notifications : Map.Map<Common.NotificationId, STypes.Notification>,
    userId : Common.UserId,
  ) : () {
    notifications.entries() |> _.forEach<(Common.NotificationId, STypes.Notification)>(func((_, n)) {
      if (n.recipientId == userId) { n.isRead := true };
    });
  };

  public func unreadCount(
    notifications : Map.Map<Common.NotificationId, STypes.Notification>,
    userId : Common.UserId,
  ) : Nat {
    notifications.entries()
      |> _.filter(func((_, n)) {
          n.recipientId == userId and not n.isRead
        })
      |> _.size()
  };
};
