import { c as createLucideIcon, r as reactExports, Z as useAdminListVideos, a4 as useAdminDeleteVideo, j as jsxRuntimeExports } from "./index-DfuXXyf9.js";
import { A as AdminLayout } from "./AdminLayout-CECS9jJs.js";
import { S as Skeleton } from "./skeleton-Br-0bP7W.js";
import { u as ue } from "./index-Bf_-2KhP.js";
import { F as Film } from "./film-CavYP9ws.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-BEiSN4FB.js";
import { T as Trash2 } from "./trash-2-Dr-K7Ntw.js";
import "./chart-column-CdlfFCbB.js";
import "./x-RD9v2cIS.js";
import "./users-DLosdweR.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      key: "emmmcr"
    }
  ]
];
const ThumbsUp = createLucideIcon("thumbs-up", __iconNode);
const PAGE_SIZE = 12n;
function VideoCard({
  video,
  index,
  onDelete
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `admin.videos.item.${index}`,
      className: "flex items-start gap-3 rounded-xl border border-border bg-card p-3 hover:bg-muted/20 transition-smooth",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-24 shrink-0 items-center justify-center rounded-lg bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "h-6 w-6 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-semibold text-foreground", children: video.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 line-clamp-2 text-xs text-muted-foreground", children: video.description || "No description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-center gap-3 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ThumbsUp, { className: "h-3 w-3" }),
              Number(video.likeCount)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "h-3 w-3" }),
              Number(video.commentCount)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              Math.floor(Number(video.duration) / 1e9),
              "s"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": `admin.videos.delete_button.${index}`,
            title: "Delete video",
            onClick: onDelete,
            className: "shrink-0 rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-smooth",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
          }
        )
      ]
    }
  );
}
function AdminVideosPage() {
  const [offset, setOffset] = reactExports.useState(0n);
  const { data: page, isLoading } = useAdminListVideos(offset, PAGE_SIZE);
  const { mutate: deleteVideo } = useAdminDeleteVideo();
  const videos = (page == null ? void 0 : page.items) ?? [];
  function handleDelete(video) {
    if (!confirm(`Delete "${video.title}"? This cannot be undone.`)) return;
    deleteVideo(video.id, {
      onSuccess: () => ue.success("Video deleted"),
      onError: () => ue.error("Failed to delete video")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Video Management", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: isLoading ? "Loading…" : `${videos.length} videos on this page` }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2", children: isLoading ? Array.from({ length: 6 }, (_, i) => `skeleton-video-${i}`).map(
      (key) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" }, key)
    ) : videos.map((video, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      VideoCard,
      {
        video,
        index: i + 1,
        onDelete: () => handleDelete(video)
      },
      video.id.toString()
    )) }),
    !isLoading && videos.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "admin.videos.empty_state",
        className: "rounded-xl border border-border bg-card py-16 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "mx-auto h-10 w-10 text-muted-foreground mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No videos uploaded yet" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "admin.videos.pagination_prev",
          disabled: offset === 0n,
          onClick: () => setOffset((o) => o >= PAGE_SIZE ? o - PAGE_SIZE : 0n),
          className: "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }),
            " Prev"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "admin.videos.pagination_next",
          disabled: !(page == null ? void 0 : page.nextOffset),
          onClick: () => (page == null ? void 0 : page.nextOffset) && setOffset(page.nextOffset),
          className: "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40 transition-smooth",
          children: [
            "Next ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
          ]
        }
      )
    ] })
  ] }) });
}
export {
  AdminVideosPage as default
};
