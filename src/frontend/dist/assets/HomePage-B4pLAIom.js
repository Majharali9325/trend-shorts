import { c as createLucideIcon, u as useAuth, r as reactExports, a as useVideoComments, b as useAddComment, j as jsxRuntimeExports, d as useIsLiked, e as useIsFollowing, f as useToggleLike, g as useFollowUser, h as useUnfollowUser, i as useShareVideo, k as useHomeFeed } from "./index-DfuXXyf9.js";
import { L as Layout } from "./Layout-tLPZh7tr.js";
import { A as Avatar, a as AvatarFallback, U as UserPlus, H as Heart, b as AvatarImage } from "./avatar-CysZGChj.js";
import { S as ScrollArea, U as UserCheck } from "./scroll-area-C4VW4g2b.js";
import { u as ue } from "./index-Bf_-2KhP.js";
import { X } from "./x-RD9v2cIS.js";
import { L as LoaderCircle, P as Play } from "./play-C2eZzRLP.js";
import { M as MessageCircle } from "./message-circle-DCn1Tc0z.js";
import { S as Skeleton } from "./skeleton-Br-0bP7W.js";
import "./shield-check-CEBxdnq4.js";
import "./index-CmSdyxYb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
];
const Pause = createLucideIcon("pause", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
];
const Volume2 = createLucideIcon("volume-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
];
const VolumeX = createLucideIcon("volume-x", __iconNode);
function timeAgo(ts) {
  const secs = Number(BigInt(Date.now()) / 1000n - ts / 1000000n);
  if (secs < 60) return `${secs}s ago`;
  if (secs < 3600) return `${Math.floor(secs / 60)}m ago`;
  if (secs < 86400) return `${Math.floor(secs / 3600)}h ago`;
  return `${Math.floor(secs / 86400)}d ago`;
}
function CommentPanel({ videoId, open, onClose }) {
  const { identity } = useAuth();
  const [text, setText] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const { data: commentsPage, isLoading } = useVideoComments(
    open ? videoId : void 0
  );
  const addComment = useAddComment();
  const comments = (commentsPage == null ? void 0 : commentsPage.items) ?? [];
  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    if (!identity) {
      ue.error("Sign in to comment");
      return;
    }
    addComment.mutate(
      { videoId, text: text.trim() },
      {
        onSuccess: () => setText(""),
        onError: () => ue.error("Failed to post comment")
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`,
        onClick: onClose,
        onKeyDown: (e) => e.key === "Enter" && onClose(),
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "video.comment_panel",
        className: `fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl glass border-t border-border/40 transition-transform duration-400 ease-out ${open ? "translate-y-0" : "translate-y-full"}`,
        style: { maxHeight: "70vh", display: "flex", flexDirection: "column" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 pt-4 pb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-1 rounded-full bg-border mx-auto absolute left-1/2 -translate-x-1/2 top-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-foreground font-display", children: "Comments" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                "data-ocid": "video.comment_close_button",
                "aria-label": "Close comments",
                className: "w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 text-muted-foreground" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1 px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 text-primary animate-spin" }) }) : comments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "video.comment_empty_state",
              className: "flex flex-col items-center justify-center py-10 gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "💬" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No comments yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground/60 text-xs", children: "Be the first to comment!" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4 pb-4", children: comments.map((comment, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              "data-ocid": `video.comment_item.${i + 1}`,
              className: "flex gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-8 h-8 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-secondary text-xs gradient-primary text-white", children: comment.authorId.toString().slice(0, 2).toUpperCase() }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground truncate", children: comment.authorId.toString().slice(0, 8) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: timeAgo(comment.createdAt) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/90 mt-0.5 break-words", children: comment.text })
                ] })
              ]
            },
            comment.authorId.toString() + String(i)
          )) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSubmit,
              className: "flex items-center gap-3 px-4 py-3 border-t border-border/40 safe-area-bottom",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    ref: inputRef,
                    type: "text",
                    value: text,
                    onChange: (e) => setText(e.target.value),
                    placeholder: "Add a comment…",
                    maxLength: 500,
                    "data-ocid": "video.comment_input",
                    className: "flex-1 min-w-0 bg-muted/50 border border-input rounded-full px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "submit",
                    disabled: !text.trim() || addComment.isPending,
                    "data-ocid": "video.comment_submit_button",
                    "aria-label": "Post comment",
                    className: "w-9 h-9 rounded-full gradient-primary flex items-center justify-center shrink-0 transition-smooth hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100",
                    children: addComment.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 text-white animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4 text-white" })
                  }
                )
              ]
            }
          )
        ]
      }
    )
  ] });
}
function formatCount(n) {
  if (n >= 1000000n) return `${(Number(n) / 1e6).toFixed(1)}M`;
  if (n >= 1000n) return `${(Number(n) / 1e3).toFixed(1)}K`;
  return n.toString();
}
function VideoActionBar({ video, onCommentOpen }) {
  const { isAuthenticated } = useAuth();
  const videoId = video.id;
  const creatorId = video.creatorId;
  const { data: isLiked = false } = useIsLiked(videoId);
  const { data: isFollowing = false } = useIsFollowing(
    isAuthenticated ? creatorId : void 0
  );
  const toggleLike = useToggleLike();
  const followUser = useFollowUser();
  const unfollowUser = useUnfollowUser();
  const shareVideo = useShareVideo();
  function requireAuth(action) {
    if (!isAuthenticated) {
      ue.error("Sign in to interact", {
        description: "Create an account to like, comment, and follow.",
        duration: 4e3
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
    navigator.clipboard.writeText(url).then(() => {
      ue.success("Link copied!", {
        description: "Share this video with your friends.",
        duration: 3e3
      });
    }).catch(() => {
      ue.success("Link copied!", { duration: 3e3 });
    });
  }
  const likeCount = formatCount(video.likeCount ?? 0n);
  const commentCount = formatCount(video.commentCount ?? 0n);
  const shareCount = formatCount(video.shareCount ?? 0n);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center gap-5",
      "data-ocid": "video.action_bar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: handleFollow,
            "aria-label": isFollowing ? "Unfollow" : "Follow",
            "data-ocid": "video.follow_button",
            className: "relative flex flex-col items-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-11 h-11 rounded-full flex items-center justify-center glass transition-smooth hover:scale-110 active:scale-95 ${isFollowing ? "border border-accent" : "gradient-primary neon-glow-pink"}`,
                  children: isFollowing ? /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "w-5 h-5 text-accent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-5 h-5 text-white" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/90 mt-1 font-medium font-body", children: isFollowing ? "Following" : "Follow" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: handleLike,
            "aria-label": isLiked ? "Unlike" : "Like",
            "data-ocid": "video.like_button",
            className: "flex flex-col items-center gap-1 group",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-2xl flex items-center justify-center glass transition-smooth hover:scale-110 active:scale-95", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Heart,
                {
                  className: `w-6 h-6 transition-smooth ${isLiked ? "fill-primary text-primary drop-shadow-[0_0_8px_oklch(0.68_0.28_343/0.8)]" : "text-white/90 group-hover:text-primary"}`
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/90 font-medium font-body", children: likeCount })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => requireAuth(onCommentOpen),
            "aria-label": "Comments",
            "data-ocid": "video.comment_button",
            className: "flex flex-col items-center gap-1 group",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-2xl flex items-center justify-center glass transition-smooth hover:scale-110 active:scale-95", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-6 h-6 text-accent group-hover:text-accent/80 transition-colors" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/90 font-medium font-body", children: commentCount })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: handleShare,
            "aria-label": "Share",
            "data-ocid": "video.share_button",
            className: "flex flex-col items-center gap-1 group",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-2xl flex items-center justify-center glass transition-smooth hover:scale-110 active:scale-95", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-6 h-6 text-white/80 group-hover:text-accent transition-colors" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/90 font-medium font-body", children: shareCount })
            ]
          }
        )
      ]
    }
  );
}
function VideoCard({ video, index, isActive }) {
  const videoRef = reactExports.useRef(null);
  const [isPlaying, setIsPlaying] = reactExports.useState(false);
  const [isMuted, setIsMuted] = reactExports.useState(true);
  const [showControls, setShowControls] = reactExports.useState(false);
  const [commentOpen, setCommentOpen] = reactExports.useState(false);
  const [isLoaded, setIsLoaded] = reactExports.useState(false);
  const controlsTimerRef = reactExports.useRef(null);
  const videoId = video.id;
  const rawSrc = video.videoUrl || "";
  const hasValidSrc = rawSrc.length > 0 && !rawSrc.startsWith("blob:");
  const videoSrc = hasValidSrc ? rawSrc : "";
  reactExports.useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isActive) {
      el.play().then(() => setIsPlaying(true)).catch(() => {
      });
    } else {
      el.pause();
      setIsPlaying(false);
      setCommentOpen(false);
    }
  }, [isActive]);
  function handleTap() {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {
      });
    } else {
      el.pause();
      setIsPlaying(false);
    }
    setShowControls(true);
    if (controlsTimerRef.current) clearTimeout(controlsTimerRef.current);
    controlsTimerRef.current = setTimeout(() => setShowControls(false), 2e3);
  }
  function handleMuteToggle(e) {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  }
  const creatorName = video.creatorId.toString().slice(0, 8);
  const creatorUsername = `@${video.creatorId.toString().slice(0, 10)}`;
  const avatarUrl = "";
  const description = video.description || video.title || "Check out this video!";
  const hashtags = [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `feed.video_card.${index + 1}`,
      className: "relative w-full h-full flex-shrink-0 bg-black overflow-hidden snap-start snap-always",
      style: { height: "100svh" },
      children: [
        hasValidSrc && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "video",
          {
            ref: videoRef,
            src: videoSrc,
            loop: true,
            muted: isMuted,
            playsInline: true,
            autoPlay: true,
            preload: "auto",
            onCanPlay: () => setIsLoaded(true),
            onError: () => setIsLoaded(true),
            onClick: handleTap,
            onKeyDown: (e) => e.key === "Enter" && handleTap(),
            className: "absolute inset-0 w-full h-full object-cover cursor-pointer",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("track", { kind: "captions" })
          }
        ),
        !isLoaded && hasValidSrc && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-card animate-pulse flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full gradient-primary opacity-40 animate-ping" }) }),
        !hasValidSrc && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 bg-card flex flex-col items-center justify-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center opacity-60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-8 h-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center px-6", children: rawSrc.startsWith("blob:") ? "Video URL expired — re-upload to watch" : "Video unavailable" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 via-black/40 to-transparent" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${showControls ? "opacity-100" : "opacity-0"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full glass flex items-center justify-center", children: isPlaying ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-8 h-8 text-white" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-8 h-8 text-white ml-1" }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleMuteToggle,
            "aria-label": isMuted ? "Unmute" : "Mute",
            "data-ocid": "video.mute_button",
            className: "absolute top-14 right-4 z-20 w-9 h-9 rounded-full glass flex items-center justify-center transition-smooth hover:scale-110 active:scale-95",
            children: isMuted ? /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeX, { className: "w-4 h-4 text-white/80" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "w-4 h-4 text-white/80" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-3 bottom-28 z-20 flex flex-col items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          VideoActionBar,
          {
            video,
            onCommentOpen: () => setCommentOpen(true)
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-20 left-4 right-20 z-20 flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-10 h-10 ring-2 ring-white/30 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: avatarUrl }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "gradient-primary text-white text-sm font-semibold", children: creatorName.charAt(0).toUpperCase() })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm truncate font-display", children: creatorName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs truncate", children: creatorUsername })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/90 text-sm line-clamp-2 font-body", children: description }),
          hashtags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-sm font-semibold truncate", children: hashtags.map((h) => `#${h}`).join(" ") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CommentPanel,
          {
            videoId,
            open: commentOpen,
            onClose: () => setCommentOpen(false)
          }
        )
      ]
    }
  );
}
const SEED_CREATOR_IDS = Array(5).fill(
  "aaaaa-aa"
);
const SAMPLE_VIDEO_URLS = [
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
];
const SEED_VIDEOS = [
  {
    id: 1n,
    title: "Neon transition pack is 🔥",
    description: "Testing the new neon transition pack!",
    creatorId: SEED_CREATOR_IDS[0],
    likeCount: 145200n,
    commentCount: 12800n,
    shareCount: 4300n,
    createdAt: BigInt(Date.now() - 108e5) * 1000000n,
    duration: 45n,
    videoBlob: {},
    videoUrl: SAMPLE_VIDEO_URLS[0]
  },
  {
    id: 2n,
    title: "Golden hour vibes only ✨",
    description: "Caught this golden hour from my rooftop, no filter needed.",
    creatorId: SEED_CREATOR_IDS[1],
    likeCount: 89400n,
    commentCount: 5600n,
    shareCount: 2100n,
    createdAt: BigInt(Date.now() - 216e5) * 1000000n,
    duration: 30n,
    videoBlob: {},
    videoUrl: SAMPLE_VIDEO_URLS[1]
  },
  {
    id: 3n,
    title: "Teaching my cat to high five 😂",
    description: "Day 7 and we finally got it! She gets a treat every time now.",
    creatorId: SEED_CREATOR_IDS[2],
    likeCount: 312000n,
    commentCount: 28900n,
    shareCount: 15400n,
    createdAt: BigInt(Date.now() - 432e5) * 1000000n,
    duration: 22n,
    videoBlob: {},
    videoUrl: SAMPLE_VIDEO_URLS[2]
  },
  {
    id: 4n,
    title: "NYC street food hunt 🍕",
    description: "Found the best hidden pizza spot in Brooklyn. You need to go.",
    creatorId: SEED_CREATOR_IDS[3],
    likeCount: 67200n,
    commentCount: 4100n,
    shareCount: 1900n,
    createdAt: BigInt(Date.now() - 864e5) * 1000000n,
    duration: 58n,
    videoBlob: {},
    videoUrl: SAMPLE_VIDEO_URLS[3]
  },
  {
    id: 5n,
    title: "Drift practice session 🚗💨",
    description: "Finally nailed the hairpin at the track. 6 months of practice!",
    creatorId: SEED_CREATOR_IDS[4],
    likeCount: 201000n,
    commentCount: 9800n,
    shareCount: 7200n,
    createdAt: BigInt(Date.now() - 1728e5) * 1000000n,
    duration: 60n,
    videoBlob: {},
    videoUrl: SAMPLE_VIDEO_URLS[4]
  }
];
function HomePage() {
  const containerRef = reactExports.useRef(null);
  const [activeIndex, setActiveIndex] = reactExports.useState(0);
  const [offset, setOffset] = reactExports.useState(0n);
  const { data: feedPage, isLoading } = useHomeFeed(offset);
  const backendVideos = (feedPage == null ? void 0 : feedPage.items) ?? [];
  const allVideos = reactExports.useCallback(() => {
    if (backendVideos.length === 0) return SEED_VIDEOS;
    const ids = new Set(backendVideos.map((v) => v.id.toString()));
    const filteredSeeds = SEED_VIDEOS.filter((v) => !ids.has(v.id.toString()));
    return [...backendVideos, ...filteredSeeds];
  }, [backendVideos])();
  reactExports.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const children = Array.from(container.children);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = children.indexOf(entry.target);
            if (idx !== -1) setActiveIndex(idx);
          }
        }
      },
      { threshold: 0.6, root: container }
    );
    for (const child of children) {
      observer.observe(child);
    }
    return () => observer.disconnect();
  }, [allVideos]);
  reactExports.useEffect(() => {
    if (activeIndex >= allVideos.length - 2 && (feedPage == null ? void 0 : feedPage.nextOffset)) {
      setOffset(feedPage.nextOffset[0] ?? offset);
    }
  }, [activeIndex, allVideos.length, feedPage, offset]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { fullscreen: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "home.page",
      ref: containerRef,
      className: "relative w-full overflow-y-scroll",
      style: {
        height: "100svh",
        scrollSnapType: "y mandatory",
        overscrollBehavior: "contain"
      },
      children: isLoading && backendVideos.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(FeedSkeleton, {}) : allVideos.map((video, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        VideoCard,
        {
          video,
          index: i,
          isActive: i === activeIndex
        },
        video.id.toString()
      ))
    }
  ) });
}
function FeedSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "home.loading_state",
      className: "w-full flex flex-col",
      style: { height: "100svh" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full h-full bg-muted/30" })
    }
  );
}
export {
  HomePage as default
};
