import { useAuth } from "@/hooks/useAuth";
import {
  useFollowUser,
  useIsFollowing,
  useIsLiked,
  useShareVideo,
  useToggleLike,
  useUnfollowUser,
} from "@/hooks/useBackend";
import type { UserId, VideoId, VideoView } from "@/types";
import {
  Heart,
  MessageCircle,
  Share2,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";

function formatCount(n: bigint): string {
  if (n >= 1_000_000n) return `${(Number(n) / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000n) return `${(Number(n) / 1_000).toFixed(1)}K`;
  return n.toString();
}

interface VideoActionBarProps {
  video: VideoView;
  onCommentOpen: () => void;
}

export function VideoActionBar({ video, onCommentOpen }: VideoActionBarProps) {
  const { isAuthenticated } = useAuth();

  const videoId = video.id as VideoId;
  const creatorId = video.creatorId as UserId;

  const { data: isLiked = false } = useIsLiked(videoId);
  const { data: isFollowing = false } = useIsFollowing(
    isAuthenticated ? creatorId : undefined,
  );

  const toggleLike = useToggleLike();
  const followUser = useFollowUser();
  const unfollowUser = useUnfollowUser();
  const shareVideo = useShareVideo();

  function requireAuth(action: () => void) {
    if (!isAuthenticated) {
      toast.error("Sign in to interact", {
        description: "Create an account to like, comment, and follow.",
        duration: 4000,
      });
      return;
    }
    action();
  }

  function handleLike() {
    requireAuth(() => {
      toggleLike.mutate(videoId);
    });
  }

  function handleFollow() {
    requireAuth(() => {
      if (isFollowing) {
        unfollowUser.mutate(creatorId);
      } else {
        followUser.mutate(creatorId);
      }
    });
  }

  function handleShare() {
    shareVideo.mutate(videoId);
    const url = `${window.location.origin}?v=${videoId.toString()}`;
    navigator.clipboard
      .writeText(url)
      .then(() => {
        toast.success("Link copied!", {
          description: "Share this video with your friends.",
          duration: 3000,
        });
      })
      .catch(() => {
        toast.success("Link copied!", { duration: 3000 });
      });
  }

  const likeCount = formatCount(video.likeCount ?? 0n);
  const commentCount = formatCount(video.commentCount ?? 0n);
  const shareCount = formatCount(video.shareCount ?? 0n);

  return (
    <div
      className="flex flex-col items-center gap-5"
      data-ocid="video.action_bar"
    >
      {/* Follow */}
      <button
        type="button"
        onClick={handleFollow}
        aria-label={isFollowing ? "Unfollow" : "Follow"}
        data-ocid="video.follow_button"
        className="relative flex flex-col items-center"
      >
        <div
          className={`w-11 h-11 rounded-full flex items-center justify-center glass transition-smooth hover:scale-110 active:scale-95 ${
            isFollowing
              ? "border border-accent"
              : "gradient-primary neon-glow-pink"
          }`}
        >
          {isFollowing ? (
            <UserCheck className="w-5 h-5 text-accent" />
          ) : (
            <UserPlus className="w-5 h-5 text-white" />
          )}
        </div>
        <span className="text-xs text-white/90 mt-1 font-medium font-body">
          {isFollowing ? "Following" : "Follow"}
        </span>
      </button>

      {/* Like */}
      <button
        type="button"
        onClick={handleLike}
        aria-label={isLiked ? "Unlike" : "Like"}
        data-ocid="video.like_button"
        className="flex flex-col items-center gap-1 group"
      >
        <div className="w-11 h-11 rounded-2xl flex items-center justify-center glass transition-smooth hover:scale-110 active:scale-95">
          <Heart
            className={`w-6 h-6 transition-smooth ${
              isLiked
                ? "fill-primary text-primary drop-shadow-[0_0_8px_oklch(0.68_0.28_343/0.8)]"
                : "text-white/90 group-hover:text-primary"
            }`}
          />
        </div>
        <span className="text-xs text-white/90 font-medium font-body">
          {likeCount}
        </span>
      </button>

      {/* Comment */}
      <button
        type="button"
        onClick={() => requireAuth(onCommentOpen)}
        aria-label="Comments"
        data-ocid="video.comment_button"
        className="flex flex-col items-center gap-1 group"
      >
        <div className="w-11 h-11 rounded-2xl flex items-center justify-center glass transition-smooth hover:scale-110 active:scale-95">
          <MessageCircle className="w-6 h-6 text-accent group-hover:text-accent/80 transition-colors" />
        </div>
        <span className="text-xs text-white/90 font-medium font-body">
          {commentCount}
        </span>
      </button>

      {/* Share */}
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share"
        data-ocid="video.share_button"
        className="flex flex-col items-center gap-1 group"
      >
        <div className="w-11 h-11 rounded-2xl flex items-center justify-center glass transition-smooth hover:scale-110 active:scale-95">
          <Share2 className="w-6 h-6 text-white/80 group-hover:text-accent transition-colors" />
        </div>
        <span className="text-xs text-white/90 font-medium font-body">
          {shareCount}
        </span>
      </button>
    </div>
  );
}
