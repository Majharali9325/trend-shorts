import { EditProfileModal } from "@/components/EditProfileModal";
import { FollowListModal } from "@/components/FollowListModal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCallerRole,
  useFollowUser,
  useIsFollowing,
  useUnfollowUser,
} from "@/hooks/useBackend";
import { UserRole } from "@/types";
import type { UserProfileView } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  Loader2,
  Moon,
  Settings,
  ShieldCheck,
  Sun,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

interface ProfileHeaderProps {
  profile: UserProfileView;
  isOwnProfile: boolean;
  isAuthenticated: boolean;
}

type FollowModalMode = "followers" | "following" | null;

function StatButton({
  count,
  label,
  onClick,
}: {
  count: bigint;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center gap-0.5 min-w-[60px] transition-smooth hover:scale-105 active:scale-95"
      data-ocid={`profile.${label.toLowerCase()}_button`}
    >
      <span className="font-bold text-lg gradient-text-primary">
        {Number(count).toLocaleString()}
      </span>
      <span className="text-xs text-muted-foreground capitalize">{label}</span>
    </button>
  );
}

function DarkModeToggle() {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  const toggle = useCallback(() => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={toggle}
      className="w-9 h-9 rounded-full glass flex items-center justify-center transition-smooth hover:scale-110 active:scale-95"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      data-ocid="profile.dark_mode_toggle"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-yellow-400" />
      ) : (
        <Moon className="w-4 h-4 text-accent" />
      )}
    </button>
  );
}

export function ProfileHeaderSkeleton() {
  return (
    <div className="px-4 pt-6 pb-4 flex flex-col items-center gap-4">
      <Skeleton className="w-24 h-24 rounded-full" />
      <div className="space-y-2 w-full max-w-xs text-center">
        <Skeleton className="h-5 w-40 mx-auto" />
        <Skeleton className="h-4 w-24 mx-auto" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

export function ProfileHeader({
  profile,
  isOwnProfile,
  isAuthenticated,
}: ProfileHeaderProps) {
  const [followModal, setFollowModal] = useState<FollowModalMode>(null);
  const [editOpen, setEditOpen] = useState(false);

  const isFollowingQuery = useIsFollowing(
    isOwnProfile ? undefined : profile.id,
  );
  const followUser = useFollowUser();
  const unfollowUser = useUnfollowUser();
  const { data: role } = useCallerRole();
  const isAdmin = role === UserRole.admin;

  const isFollowing = isFollowingQuery.data ?? false;
  const avatarUrl = profile.avatarBlob?.getDirectURL();
  const initials = profile.displayName
    ? profile.displayName.slice(0, 2).toUpperCase()
    : "U";

  const handleFollowToggle = async () => {
    if (!isAuthenticated) {
      toast.error("Sign in to follow users.");
      return;
    }
    try {
      if (isFollowing) {
        await unfollowUser.mutateAsync(profile.id);
        toast.success(`Unfollowed ${profile.displayName}`);
      } else {
        await followUser.mutateAsync(profile.id);
        toast.success(`Following ${profile.displayName}!`);
      }
    } catch {
      toast.error("Something went wrong. Try again.");
    }
  };

  const isFollowPending = followUser.isPending || unfollowUser.isPending;

  return (
    <>
      <div className="px-4 pt-6 pb-2" data-ocid="profile.section">
        {/* Top row: avatar + settings/dark toggle */}
        <div className="flex items-start justify-between mb-4">
          <div />
          {/* Avatar centered via absolute */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full p-[2px] gradient-primary">
              <Avatar className="w-full h-full ring-2 ring-background">
                {avatarUrl && (
                  <AvatarImage src={avatarUrl} alt={profile.displayName} />
                )}
                <AvatarFallback className="gradient-primary text-white font-bold text-2xl">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </div>
            {profile.isBanned && (
              <Badge
                variant="destructive"
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[10px] px-1.5 py-0"
              >
                Banned
              </Badge>
            )}
          </div>
          {isOwnProfile ? <DarkModeToggle /> : <div className="w-9" />}
        </div>

        {/* Name + username */}
        <div className="text-center mb-3">
          <h1 className="font-bold text-xl text-foreground truncate">
            {profile.displayName}
          </h1>
          <p className="text-sm text-muted-foreground">@{profile.username}</p>
          {profile.bio && (
            <p className="text-sm text-foreground/80 mt-2 leading-relaxed max-w-xs mx-auto">
              {profile.bio}
            </p>
          )}
        </div>

        {/* Stats row */}
        <div className="flex justify-center gap-8 mb-4">
          <StatButton
            count={profile.followerCount}
            label="followers"
            onClick={() => setFollowModal("followers")}
          />
          <div className="w-px bg-border" />
          <StatButton
            count={profile.followingCount}
            label="following"
            onClick={() => setFollowModal("following")}
          />
        </div>

        {/* CTA button */}
        {isOwnProfile ? (
          <div className="flex flex-col gap-2">
            <Button
              type="button"
              variant="outline"
              className="w-full font-semibold border-border/60 hover:bg-muted/50"
              onClick={() => setEditOpen(true)}
              data-ocid="profile.edit_button"
            >
              <Settings className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
            {isAdmin && (
              <Link to="/admin/login">
                <Button
                  type="button"
                  className="w-full font-semibold gradient-primary text-white neon-glow-pink border-0"
                  data-ocid="profile.admin_button"
                >
                  <ShieldCheck className="w-4 h-4 mr-2" />
                  Admin Panel
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <Button
            type="button"
            onClick={handleFollowToggle}
            disabled={isFollowPending}
            className={`w-full font-semibold border-0 ${
              isFollowing
                ? "bg-muted text-foreground hover:bg-destructive/20 hover:text-destructive"
                : "gradient-primary text-white neon-glow-pink"
            }`}
            data-ocid="profile.follow_button"
          >
            {isFollowPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isFollowing ? (
              <>
                <UserCheck className="w-4 h-4 mr-2" />
                Following
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4 mr-2" />
                Follow
              </>
            )}
          </Button>
        )}
      </div>

      {/* Modals */}
      <FollowListModal
        isOpen={followModal !== null}
        onClose={() => setFollowModal(null)}
        userId={profile.id}
        mode={followModal ?? "followers"}
      />

      {isOwnProfile && (
        <EditProfileModal
          isOpen={editOpen}
          onClose={() => setEditOpen(false)}
          profile={profile}
        />
      )}
    </>
  );
}
