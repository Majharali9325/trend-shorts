import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useFollowers, useFollowing } from "@/hooks/useBackend";
import type { UserId, UserProfileView } from "@/types";
import { useRouter } from "@tanstack/react-router";
import { Users } from "lucide-react";

interface FollowListModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: UserId | undefined;
  mode: "followers" | "following";
}

function UserRow({
  user,
  onClose,
}: {
  user: UserProfileView;
  onClose: () => void;
}) {
  const router = useRouter();
  const avatarUrl = user.avatarBlob?.getDirectURL();
  const initials = user.displayName
    ? user.displayName.slice(0, 2).toUpperCase()
    : "U";

  const handleClick = () => {
    onClose();
    router.navigate({
      to: "/profile/$userId",
      params: { userId: user.id.toString() },
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-muted/50 transition-smooth text-left"
      data-ocid="follow-list.item"
    >
      <Avatar className="w-11 h-11 ring-2 ring-border">
        {avatarUrl && <AvatarImage src={avatarUrl} alt={user.displayName} />}
        <AvatarFallback className="gradient-primary text-white font-bold text-sm">
          {initials}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-foreground truncate">
          {user.displayName}
        </p>
        <p className="text-sm text-muted-foreground truncate">
          @{user.username}
        </p>
      </div>
      <span className="text-xs text-muted-foreground">
        {Number(user.followerCount).toLocaleString()} followers
      </span>
    </button>
  );
}

function LoadingRows() {
  return (
    <div className="space-y-1 p-2">
      {Array.from({ length: 5 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
        <div key={i} className="flex items-center gap-3 p-3">
          <Skeleton className="w-11 h-11 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

function FollowersList({
  userId,
  onClose,
}: { userId: UserId; onClose: () => void }) {
  const { data, isLoading } = useFollowers(userId);
  if (isLoading) return <LoadingRows />;
  const items = data?.items ?? [];
  if (!items.length) {
    return (
      <div
        className="flex flex-col items-center justify-center py-12 text-muted-foreground"
        data-ocid="follow-list.empty_state"
      >
        <Users className="w-10 h-10 mb-3 opacity-40" />
        <p className="text-sm">No followers yet</p>
      </div>
    );
  }
  return (
    <div className="space-y-1 p-2">
      {items.map((user) => (
        <UserRow key={user.id.toString()} user={user} onClose={onClose} />
      ))}
    </div>
  );
}

function FollowingList({
  userId,
  onClose,
}: { userId: UserId; onClose: () => void }) {
  const { data, isLoading } = useFollowing(userId);
  if (isLoading) return <LoadingRows />;
  const items = data?.items ?? [];
  if (!items.length) {
    return (
      <div
        className="flex flex-col items-center justify-center py-12 text-muted-foreground"
        data-ocid="follow-list.empty_state"
      >
        <Users className="w-10 h-10 mb-3 opacity-40" />
        <p className="text-sm">Not following anyone yet</p>
      </div>
    );
  }
  return (
    <div className="space-y-1 p-2">
      {items.map((user) => (
        <UserRow key={user.id.toString()} user={user} onClose={onClose} />
      ))}
    </div>
  );
}

export function FollowListModal({
  isOpen,
  onClose,
  userId,
  mode,
}: FollowListModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="glass border-border/60 sm:max-w-sm w-[92vw] rounded-2xl p-0"
        data-ocid="follow-list.dialog"
      >
        <DialogHeader className="px-4 pt-4 pb-2">
          <DialogTitle className="gradient-text-primary text-lg font-bold">
            {mode === "followers" ? "Followers" : "Following"}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh]">
          {userId ? (
            mode === "followers" ? (
              <FollowersList userId={userId} onClose={onClose} />
            ) : (
              <FollowingList userId={userId} onClose={onClose} />
            )
          ) : null}
        </ScrollArea>
        <div className="p-3 border-t border-border/40">
          <Button
            type="button"
            variant="ghost"
            className="w-full text-muted-foreground"
            onClick={onClose}
            data-ocid="follow-list.close_button"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
