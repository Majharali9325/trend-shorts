import { c as createLucideIcon, p as useRouter, j as jsxRuntimeExports, q as useActor, s as useNotifications, t as useMarkNotificationsRead, B as Button, v as useUserProfile, w as createActor } from "./index-DfuXXyf9.js";
import { L as Layout, B as Bell } from "./Layout-tLPZh7tr.js";
import { A as Avatar, b as AvatarImage, a as AvatarFallback, H as Heart, U as UserPlus } from "./avatar-CysZGChj.js";
import { M as MessageCircle } from "./message-circle-DCn1Tc0z.js";
import { S as Skeleton } from "./skeleton-Br-0bP7W.js";
import { L as LogIn } from "./log-in-B_gn56ON.js";
import "./shield-check-CEBxdnq4.js";
import "./index-CmSdyxYb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
      key: "178tsu"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05", key: "1hqiys" }]
];
const BellOff = createLucideIcon("bell-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode);
function timeAgo(timestamp) {
  const seconds = Math.floor(
    (Date.now() - Number(timestamp / 1000000n)) / 1e3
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
function getNotifMeta(notif) {
  const type = notif.notifType;
  if (type.__kind__ === "like") {
    return {
      label: "liked your video",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-3.5 h-3.5 fill-current" }),
      iconBg: "bg-primary",
      videoId: type.like.videoId
    };
  }
  if (type.__kind__ === "comment") {
    return {
      label: "commented on your video",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-3.5 h-3.5 fill-current" }),
      iconBg: "bg-accent",
      videoId: type.comment.videoId
    };
  }
  return {
    label: "started following you",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-3.5 h-3.5" }),
    iconBg: "gradient-primary"
  };
}
function NotificationItem({
  notification,
  actor,
  index
}) {
  var _a;
  const router = useRouter();
  const meta = getNotifMeta(notification);
  const isUnread = !notification.isRead;
  const avatarUrl = (_a = actor == null ? void 0 : actor.avatarBlob) == null ? void 0 : _a.getDirectURL();
  const displayName = (actor == null ? void 0 : actor.displayName) || (actor == null ? void 0 : actor.username) || "User";
  const initials = displayName.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
  function handleClick() {
    if (meta.videoId !== void 0) {
      router.navigate({ to: "/" });
    } else {
      router.navigate({
        to: "/profile/$userId",
        params: { userId: notification.actorId.toString() }
      });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      "data-ocid": `notifications.item.${index}`,
      onClick: handleClick,
      className: `
        w-full flex items-center gap-3 px-4 py-3.5
        transition-smooth hover:bg-muted/50 active:scale-[0.99]
        relative group text-left
        ${isUnread ? "bg-primary/[0.06]" : ""}
      `,
      children: [
        isUnread && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full neon-glow-pink",
            style: { background: "oklch(0.68 0.28 343)" },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-12 h-12 border-2 border-border", children: [
            avatarUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: avatarUrl, alt: displayName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-secondary text-secondary-foreground text-sm font-semibold", children: initials })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `
            absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full
            flex items-center justify-center text-white shadow-md
            ${meta.iconBg}
          `,
              "aria-hidden": "true",
              children: meta.icon
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm leading-snug", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: displayName }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: meta.label })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70 mt-0.5", children: timeAgo(notification.createdAt) })
        ] }),
        isUnread && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "shrink-0 w-2 h-2 rounded-full",
            style: { background: "oklch(0.68 0.28 343)" },
            "aria-label": "unread"
          }
        )
      ]
    }
  );
}
function NotificationWithActor({
  notification,
  index
}) {
  const actorQuery = useUserProfile(notification.actorId);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    NotificationItem,
    {
      notification,
      actor: actorQuery.data ?? null,
      index: index + 1
    }
  );
}
function NotificationSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-12 h-12 rounded-full shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-3/4 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/3 rounded" })
    ] })
  ] });
}
function NotificationsPage() {
  var _a;
  const router = useRouter();
  const { actor, isFetching } = useActor(createActor);
  const notifQuery = useNotifications();
  const markRead = useMarkNotificationsRead();
  const isLoading = isFetching || notifQuery.isLoading;
  const notifications = ((_a = notifQuery.data) == null ? void 0 : _a.items) ?? [];
  const unreadCount = notifications.filter((n) => !n.isRead).length;
  if (!isFetching && !actor) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Layout,
      {
        header: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-bold gradient-text-primary", children: "Activity" }) }),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "notifications.login_prompt",
            className: "flex-1 flex flex-col items-center justify-center gap-5 px-8 py-16",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full gradient-primary flex items-center justify-center neon-glow-pink", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-9 h-9 text-white" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground", children: "Sign in to see activity" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Log in to get notified when people like, comment on, or follow you." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  "data-ocid": "notifications.login_button",
                  className: "gradient-primary neon-glow-pink text-white font-semibold px-8 py-2.5 rounded-full border-0",
                  onClick: () => router.navigate({ to: "/profile" }),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4 mr-2" }),
                    "Sign In"
                  ]
                }
              )
            ]
          }
        )
      }
    );
  }
  const header = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-bold gradient-text-primary", children: "Activity" }),
    unreadCount > 0 && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        variant: "ghost",
        size: "sm",
        "data-ocid": "notifications.mark_all_read_button",
        onClick: () => markRead.mutate(void 0),
        disabled: markRead.isPending,
        className: "text-xs text-muted-foreground hover:text-primary gap-1.5 h-8 px-3 rounded-full",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { className: "w-3.5 h-3.5" }),
          "Mark all read"
        ]
      }
    )
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { header, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "notifications.page", className: "animate-fade-in", children: [
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "notifications.loading_state",
        className: "divide-y divide-border/40",
        children: Array.from({ length: 7 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton list
          /* @__PURE__ */ jsxRuntimeExports.jsx(NotificationSkeleton, {}, i)
        ))
      }
    ),
    !isLoading && notifications.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "notifications.empty_state",
        className: "flex flex-col items-center justify-center gap-5 px-8 py-20 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BellOff, { className: "w-9 h-9 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-foreground", children: "No notifications yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: "When people like your videos, comment, or follow you, you'll see it here." })
          ] })
        ]
      }
    ),
    !isLoading && notifications.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "notifications.list",
        className: "divide-y divide-border/30",
        children: notifications.map((notification, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          NotificationWithActor,
          {
            notification,
            index: idx
          },
          notification.id.toString()
        ))
      }
    ),
    notifQuery.isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "notifications.error_state",
        className: "flex flex-col items-center gap-3 px-8 py-12 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Failed to load notifications." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: () => notifQuery.refetch(),
              className: "rounded-full",
              children: "Try again"
            }
          )
        ]
      }
    )
  ] }) });
}
export {
  NotificationsPage as default
};
