import Map "mo:core/Map";
import Int "mo:core/Int";
import Common "../types/common";
import VTypes "../types/videos";
import Prim "mo:prim";
import Nat8 "mo:core/Nat8";

module {
  // Hex-encode a Blob to a lowercase hex Text string
  public func blobToHex(b : Blob) : Text {
    let bytes = b.vals();
    var hex = "";
    let hexChars = ["0","1","2","3","4","5","6","7","8","9","a","b","c","d","e","f"];
    for (byte in bytes) {
      let hi = (byte / 16).toNat();
      let lo = (byte % 16).toNat();
      hex #= hexChars[hi] # hexChars[lo];
    };
    hex
  };

  // Build a permanent ICP object-storage gateway URL from the canister ID and blob hash
  public func buildBlobUrl(canisterId : Principal, blobHash : Blob) : Text {
    "https://" # canisterId.toText() # ".icp0.io/blobs/" # blobToHex(blobHash)
  };

  func likeKey(userId : Common.UserId, videoId : Common.VideoId) : Text {
    userId.toText() # ":" # videoId.toText()
  };

  public func toView(v : VTypes.Video) : VTypes.VideoView {
    {
      id = v.id;
      title = v.title;
      description = v.description;
      videoUrl = v.videoUrl;
      videoBlob = v.videoBlob;
      thumbnailBlob = v.thumbnailBlob;
      creatorId = v.creatorId;
      duration = v.duration;
      likeCount = v.likeCount;
      commentCount = v.commentCount;
      shareCount = v.shareCount;
      createdAt = v.createdAt;
    }
  };

  public func newVideo(
    id : Common.VideoId,
    args : VTypes.CreateVideoArgs,
    creatorId : Common.UserId,
    now : Common.Timestamp,
  ) : VTypes.Video {
    {
      id;
      var title = args.title;
      var description = args.description;
      var videoUrl = ""; // permanent URL set after blob registration
      videoBlob = args.videoBlob;
      thumbnailBlob = args.thumbnailBlob;
      creatorId;
      duration = args.duration;
      var likeCount = 0;
      var commentCount = 0;
      var shareCount = 0;
      var isDeleted = false;
      createdAt = now;
    }
  };

  public func homeFeed(
    videos : Map.Map<Common.VideoId, VTypes.Video>,
    offset : Nat,
    limit : Nat,
  ) : Common.Page<VTypes.VideoView> {
    // Sort by createdAt descending (most recent first)
    let all = videos.entries()
      |> _.filter(func((_, v)) { not v.isDeleted })
      |> _.map(func((_, v)) { toView(v) })
      |> _.toArray();
    let sorted = all.sort(func(a, b) { Int.compare(b.createdAt, a.createdAt) });
    let total = sorted.size();
    let start = if (offset >= total) { total } else { offset };
    let end_ = if (start + limit > total) { total } else { start + limit };
    let items = sorted.values() |> _.drop(start) |> _.take(end_ - start) |> _.toArray();
    { items; nextOffset = if (end_ < total) { ?end_ } else { null } }
  };

  public func userFeed(
    videos : Map.Map<Common.VideoId, VTypes.Video>,
    creatorId : Common.UserId,
    offset : Nat,
    limit : Nat,
  ) : Common.Page<VTypes.VideoView> {
    let all = videos.entries()
      |> _.filter(func((_, v)) {
          not v.isDeleted and v.creatorId == creatorId
        })
      |> _.map(func((_, v)) { toView(v) })
      |> _.toArray();
    let sorted = all.sort(func(a, b) { Int.compare(b.createdAt, a.createdAt) });
    let total = sorted.size();
    let start = if (offset >= total) { total } else { offset };
    let end_ = if (start + limit > total) { total } else { start + limit };
    let items = sorted.values() |> _.drop(start) |> _.take(end_ - start) |> _.toArray();
    { items; nextOffset = if (end_ < total) { ?end_ } else { null } }
  };

  // Returns true if now liked, false if unliked
  public func toggleLike(
    likes : Map.Map<Text, Bool>,
    videos : Map.Map<Common.VideoId, VTypes.Video>,
    userId : Common.UserId,
    videoId : Common.VideoId,
  ) : Bool {
    let key = likeKey(userId, videoId);
    let nowLiked = switch (likes.get(key)) {
      case (?true) { false };
      case _ { true };
    };
    if (nowLiked) {
      likes.add(key, true);
      switch (videos.get(videoId)) { case (?v) { v.likeCount += 1 }; case null {} };
    } else {
      likes.remove(key);
      switch (videos.get(videoId)) { case (?v) { if (v.likeCount > 0) { v.likeCount -= 1 } }; case null {} };
    };
    nowLiked
  };

  public func isLiked(
    likes : Map.Map<Text, Bool>,
    userId : Common.UserId,
    videoId : Common.VideoId,
  ) : Bool {
    switch (likes.get(likeKey(userId, videoId))) {
      case (?true) { true };
      case _ { false };
    }
  };

  public func incrementShare(
    videos : Map.Map<Common.VideoId, VTypes.Video>,
    videoId : Common.VideoId,
  ) : () {
    switch (videos.get(videoId)) {
      case (?v) { v.shareCount += 1 };
      case null {};
    }
  };
};
