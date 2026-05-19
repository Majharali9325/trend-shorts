import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { NotificationView, UserProfileView } from "@/types";
import { useRouter } from "@tanstack/react-router";
import { Heart, MessageCircle, UserPlus } from "lucide-react";

function timeAgo(timestamp: bigint): string {
  const seconds = Math.floor(
    (Date.now() - Number(timestamp / 1_000_000n)) / 1000,
  );
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return `${Math.floor(days / 7)}w ago`;
}

function getNotifMeta(notif: NotificationView): {
  label: string;
  icon: React.ReactNode;
  iconBg: string;
  videoId?: bigint;
} {
  const type = notif.notifType;
  if (type.__kind__ === "like") {
    return {
      label: "liked your video",
      icon: <Heart className="w-3.5 h-3.5 fill-current" />,
      iconBg: "bg-primary",
      videoId: type.like.videoId,
    };
  }
  if (type.__kind__ === "comment") {
    return {
      label: "commented on your video",
      icon: <MessageCircle className="w-3.5 h-3.5 fill-current" />,
      iconBg: "bg-accent",
      videoId: type.comment.videoId,
    };
  }
  return {
    label: "started following you",
    icon: <UserPlus className="w-3.5 h-3.5" />,
    iconBg: "gradient-primary",
  };
}

interface NotificationItemProps {
  notification: NotificationView;
  actor?: UserProfileView | null;
  index: number;
}

export function NotificationItem({
  notification,
  actor,
  index,
}: NotificationItemProps) {
  const router = useRouter();
  const meta = getNotifMeta(notification);
  const isUnread = !notification.isRead;

  const avatarUrl = actor?.avatarBlob?.getDirectURL();
  const displayName = actor?.displayName || actor?.username || "User";
  const initials = displayName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  function handleClick() {
    if (meta.videoId !== undefined) {
      router.navigate({ to: "/" });
    } else {
      router.navigate({
        to: "/profile/$userId",
        params: { userId: notification.actorId.toString() },
      });
    }
  }

  return (
    <button
      type="button"
      data-ocid={`notifications.item.${index}`}
      onClick={handleClick}
      className={`
        w-full flex items-center gap-3 px-4 py-3.5
        transition-smooth hover:bg-muted/50 active:scale-[0.99]
        relative group text-left
        ${isUnread ? "bg-primary/[0.06]" : ""}
      `}
    >
      {/* Unread indicator bar */}
      {isUnread && (
        <span
          className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full neon-glow-pink"
          style={{ background: "oklch(0.68 0.28 343)" }}
          aria-hidden="true"
        />
      )}

      {/* Avatar with notification type badge */}
      <div className="relative shrink-0">
        <Avatar className="w-12 h-12 border-2 border-border">
          {avatarUrl && <AvatarImage src={avatarUrl} alt={displayName} />}
          <AvatarFallback className="bg-secondary text-secondary-foreground text-sm font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        {/* Type badge */}
        <span
          className={`
            absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full
            flex items-center justify-center text-white shadow-md
            ${meta.iconBg}
          `}
          aria-hidden="true"
        >
          {meta.icon}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm leading-snug">
          <span className="font-semibold text-foreground">{displayName}</span>{" "}
          <span className="text-muted-foreground">{meta.label}</span>
        </p>
        <p className="text-xs text-muted-foreground/70 mt-0.5">
          {timeAgo(notification.createdAt)}
        </p>
      </div>

      {/* Unread dot */}
      {isUnread && (
        <span
          className="shrink-0 w-2 h-2 rounded-full"
          style={{ background: "oklch(0.68 0.28 343)" }}
          aria-label="unread"
        />
      )}
    </button>
  );
}
