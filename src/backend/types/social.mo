import Common "common";

module {
  public type Comment = {
    id : Common.CommentId;
    videoId : Common.VideoId;
    authorId : Common.UserId;
    var text : Text;
    createdAt : Common.Timestamp;
  };

  public type CommentView = {
    id : Common.CommentId;
    videoId : Common.VideoId;
    authorId : Common.UserId;
    text : Text;
    createdAt : Common.Timestamp;
  };

  public type NotificationType = {
    #like : { videoId : Common.VideoId };
    #comment : { videoId : Common.VideoId; commentId : Common.CommentId };
    #follow;
  };

  public type Notification = {
    id : Common.NotificationId;
    recipientId : Common.UserId;
    actorId : Common.UserId;
    notifType : NotificationType;
    var isRead : Bool;
    createdAt : Common.Timestamp;
  };

  public type NotificationView = {
    id : Common.NotificationId;
    recipientId : Common.UserId;
    actorId : Common.UserId;
    notifType : NotificationType;
    isRead : Bool;
    createdAt : Common.Timestamp;
  };
};
