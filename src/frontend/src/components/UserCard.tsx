import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useFollowUser,
  useIsFollowing,
  useUnfollowUser,
} from "@/hooks/useBackend";
import type { UserId, UserProfileView } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { useState } from "react";

interface UserCardProps {
  user: UserProfileView;
  index?: number;
}

function formatCount(n: bigint): string {
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toString();
}

export function UserCard({ user, index = 0 }: UserCardProps) {
  const navigate = useNavigate();
  const userId = user.id as UserId;
  const { data: isFollowing } = useIsFollowing(userId);
  const followMutation = useFollowUser();
  const unfollowMutation = useUnfollowUser();
  const [optimisticFollow, setOptimisticFollow] = useState<boolean | null>(
    null,
  );

  const following = optimisticFollow ?? isFollowing ?? false;
  const isPending = followMutation.isPending || unfollowMutation.isPending;

  const handleFollow = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !following;
    setOptimisticFollow(next);
    const mutation = next ? followMutation : unfollowMutation;
    mutation.mutate(userId, {
      onError: () => setOptimisticFollow(!next),
      onSuccess: () => setOptimisticFollow(null),
    });
  };

  const handleNavigate = () => {
    navigate({ to: "/profile/$userId", params: { userId: userId.toString() } });
  };

  const initials = (user.displayName || user.username || "?")
    .slice(0, 2)
    .toUpperCase();

  const avatarColors = [
    "from-pink-500 to-purple-600",
    "from-cyan-500 to-blue-600",
    "from-purple-500 to-pink-600",
    "from-blue-500 to-cyan-600",
    "from-fuchsia-500 to-pink-600",
  ];
  const colorClass =
    avatarColors[
      Math.abs(
        userId
          .toString()
          .split("")
          .reduce((a, c) => a + c.charCodeAt(0), 0),
      ) % avatarColors.length
    ] ?? avatarColors[0];

  return (
    <button
      type="button"
      data-ocid={`search.user_card.${index + 1}`}
      className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border hover:border-primary/40 transition-smooth cursor-pointer active:scale-[0.98] animate-slide-up w-full text-left"
      style={{ animationDelay: `${index * 0.05}s` }}
      onClick={handleNavigate}
    >
      {/* Avatar */}
      <div
        className={`w-12 h-12 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center flex-shrink-0 font-display font-bold text-white text-sm shadow-md`}
      >
        {initials}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-display font-semibold text-foreground truncate leading-tight">
          {user.displayName || user.username}
        </p>
        <p className="text-sm text-muted-foreground truncate">
          @{user.username}
        </p>
        <div className="flex items-center gap-1 mt-0.5">
          <Users className="w-3 h-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            {formatCount(user.followerCount)} followers
          </span>
        </div>
      </div>

      {/* Follow button */}
      <Button
        data-ocid={`search.follow_button.${index + 1}`}
        type="button"
        size="sm"
        variant={following ? "outline" : "default"}
        className={
          following
            ? "border-primary/50 text-primary hover:bg-primary/10 min-w-[88px]"
            : "gradient-primary text-white border-0 neon-glow-pink min-w-[88px] hover:opacity-90"
        }
        disabled={isPending}
        onClick={handleFollow}
      >
        {following ? "Following" : "Follow"}
      </Button>
    </button>
  );
}

export function UserCardSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
      <Skeleton className="w-12 h-12 rounded-full flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-24" />
      </div>
      <Skeleton className="h-9 w-[88px] rounded-md" />
    </div>
  );
}
