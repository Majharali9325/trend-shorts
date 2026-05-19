import { createActor } from "@/backend";
import { Layout } from "@/components/Layout";
import { NotificationItem } from "@/components/NotificationItem";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useMarkNotificationsRead,
  useNotifications,
  useUserProfile,
} from "@/hooks/useBackend";
import type { NotificationView } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useRouter } from "@tanstack/react-router";
import { Bell, BellOff, CheckCheck, LogIn } from "lucide-react";

// Resolve each notification's actor profile
function NotificationWithActor({
  notification,
  index,
}: {
  notification: NotificationView;
  index: number;
}) {
  const actorQuery = useUserProfile(notification.actorId);
  return (
    <NotificationItem
      notification={notification}
      actor={actorQuery.data ?? null}
      index={index + 1}
    />
  );
}

function NotificationSkeleton() {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <Skeleton className="w-12 h-12 rounded-full shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3.5 w-3/4 rounded" />
        <Skeleton className="h-3 w-1/3 rounded" />
      </div>
    </div>
  );
}

export default function NotificationsPage() {
  const router = useRouter();
  const { actor, isFetching } = useActor(createActor);
  const notifQuery = useNotifications();
  const markRead = useMarkNotificationsRead();

  const isLoading = isFetching || notifQuery.isLoading;
  const notifications = notifQuery.data?.items ?? [];
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  // Login prompt for unauthenticated users
  if (!isFetching && !actor) {
    return (
      <Layout
        header={
          <div className="px-4 py-3">
            <h1 className="text-lg font-bold gradient-text-primary">
              Activity
            </h1>
          </div>
        }
      >
        <div
          data-ocid="notifications.login_prompt"
          className="flex-1 flex flex-col items-center justify-center gap-5 px-8 py-16"
        >
          <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center neon-glow-pink">
            <Bell className="w-9 h-9 text-white" />
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-xl font-bold text-foreground">
              Sign in to see activity
            </h2>
            <p className="text-sm text-muted-foreground">
              Log in to get notified when people like, comment on, or follow
              you.
            </p>
          </div>
          <Button
            data-ocid="notifications.login_button"
            className="gradient-primary neon-glow-pink text-white font-semibold px-8 py-2.5 rounded-full border-0"
            onClick={() => router.navigate({ to: "/profile" })}
          >
            <LogIn className="w-4 h-4 mr-2" />
            Sign In
          </Button>
        </div>
      </Layout>
    );
  }

  const header = (
    <div className="flex items-center justify-between px-4 py-3">
      <h1 className="text-lg font-bold gradient-text-primary">Activity</h1>
      {unreadCount > 0 && !isLoading && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          data-ocid="notifications.mark_all_read_button"
          onClick={() => markRead.mutate(undefined)}
          disabled={markRead.isPending}
          className="text-xs text-muted-foreground hover:text-primary gap-1.5 h-8 px-3 rounded-full"
        >
          <CheckCheck className="w-3.5 h-3.5" />
          Mark all read
        </Button>
      )}
    </div>
  );

  return (
    <Layout header={header}>
      <div data-ocid="notifications.page" className="animate-fade-in">
        {isLoading && (
          <div
            data-ocid="notifications.loading_state"
            className="divide-y divide-border/40"
          >
            {Array.from({ length: 7 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton list
              <NotificationSkeleton key={i} />
            ))}
          </div>
        )}

        {!isLoading && notifications.length === 0 && (
          <div
            data-ocid="notifications.empty_state"
            className="flex flex-col items-center justify-center gap-5 px-8 py-20 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <BellOff className="w-9 h-9 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">
                No notifications yet
              </h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                When people like your videos, comment, or follow you, you'll see
                it here.
              </p>
            </div>
          </div>
        )}

        {!isLoading && notifications.length > 0 && (
          <div
            data-ocid="notifications.list"
            className="divide-y divide-border/30"
          >
            {notifications.map((notification, idx) => (
              <NotificationWithActor
                key={notification.id.toString()}
                notification={notification}
                index={idx}
              />
            ))}
          </div>
        )}

        {notifQuery.isError && (
          <div
            data-ocid="notifications.error_state"
            className="flex flex-col items-center gap-3 px-8 py-12 text-center"
          >
            <p className="text-sm text-muted-foreground">
              Failed to load notifications.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => notifQuery.refetch()}
              className="rounded-full"
            >
              Try again
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
