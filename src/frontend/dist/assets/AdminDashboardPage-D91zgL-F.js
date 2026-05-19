import { X as useAdminDashboardStats, Y as useAdminListUsers, Z as useAdminListVideos, _ as useAdminListReports, $ as TriangleAlert, j as jsxRuntimeExports, L as Link } from "./index-DfuXXyf9.js";
import { A as AdminLayout } from "./AdminLayout-CECS9jJs.js";
import { S as Skeleton } from "./skeleton-Br-0bP7W.js";
import { U as Users } from "./users-DLosdweR.js";
import { F as Film } from "./film-CavYP9ws.js";
import { T as TrendingUp } from "./trending-up-CHNCZkri.js";
import "./chart-column-CdlfFCbB.js";
import "./x-RD9v2cIS.js";
function StatCard({
  label,
  value,
  icon: Icon,
  accent,
  isLoading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 flex items-start gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: label }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mt-1.5 h-7 w-20" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: value })
    ] })
  ] });
}
function AdminDashboardPage() {
  const { data: stats, isLoading: statsLoading } = useAdminDashboardStats();
  const { data: usersPage } = useAdminListUsers(0n, 5n);
  const { data: videosPage } = useAdminListVideos(0n, 5n);
  const { data: reportsPage } = useAdminListReports(0n, 5n);
  const statCards = [
    {
      label: "Total Users",
      value: stats ? Number(stats.totalUsers).toLocaleString() : "—",
      icon: Users,
      accent: "bg-primary/15 text-primary"
    },
    {
      label: "Total Videos",
      value: stats ? Number(stats.totalVideos).toLocaleString() : "—",
      icon: Film,
      accent: "bg-accent/15 text-accent"
    },
    {
      label: "Total Reports",
      value: stats ? Number(stats.totalReports).toLocaleString() : "—",
      icon: TriangleAlert,
      accent: "bg-destructive/15 text-destructive"
    },
    {
      label: "Open Reports",
      value: stats ? Number(stats.openReports).toLocaleString() : "—",
      icon: TrendingUp,
      accent: "bg-chart-4/15 text-chart-4"
    }
  ];
  const recentUsers = (usersPage == null ? void 0 : usersPage.items) ?? [];
  const recentVideos = (videosPage == null ? void 0 : videosPage.items) ?? [];
  const openReports = ((reportsPage == null ? void 0 : reportsPage.items) ?? []).filter(
    (r) => r.status.toString() === "open"
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 max-w-5xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4",
        "data-ocid": "admin.dashboard.stats_panel",
        children: statCards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { ...card, isLoading: statsLoading }, card.label))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border bg-card p-5",
          "data-ocid": "admin.dashboard.recent_users_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Recent Users" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/admin/users",
                  className: "text-xs text-primary hover:underline",
                  children: "View all"
                }
              )
            ] }),
            recentUsers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-4", children: "No users yet" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: recentUsers.slice(0, 5).map((user, i) => {
              var _a, _b;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  "data-ocid": `admin.dashboard.user_item.${i + 1}`,
                  className: "flex items-center gap-3 rounded-lg p-2 hover:bg-muted transition-smooth",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold", children: (((_a = user.displayName) == null ? void 0 : _a[0]) ?? ((_b = user.username) == null ? void 0 : _b[0]) ?? "U").toUpperCase() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-medium text-foreground", children: user.displayName || user.username }),
                      user.isBanned && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-destructive", children: "Banned" })
                    ] })
                  ]
                },
                user.id.toString()
              );
            }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border bg-card p-5",
          "data-ocid": "admin.dashboard.recent_reports_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Open Reports" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/admin/reports",
                  className: "text-xs text-primary hover:underline",
                  children: "View all"
                }
              )
            ] }),
            openReports.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-4", children: "No open reports" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: openReports.slice(0, 5).map((report, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                "data-ocid": `admin.dashboard.report_item.${i + 1}`,
                className: "flex items-start gap-3 rounded-lg p-2 hover:bg-muted transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 inline-flex items-center rounded-full bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive", children: String(report.targetType) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm text-foreground", children: report.reason })
                ]
              },
              report.id.toString()
            )) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border bg-card p-5",
        "data-ocid": "admin.dashboard.recent_videos_panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Recent Videos" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/admin/videos",
                className: "text-xs text-primary hover:underline",
                children: "View all"
              }
            )
          ] }),
          recentVideos.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-4", children: "No videos yet" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border", children: recentVideos.slice(0, 5).map((video, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              "data-ocid": `admin.dashboard.video_item.${i + 1}`,
              className: "flex items-center gap-3 py-2.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "h-4 w-4 shrink-0 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-medium text-foreground", children: video.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    Number(video.likeCount),
                    " likes ·",
                    " ",
                    Number(video.commentCount),
                    " comments"
                  ] })
                ] })
              ]
            },
            video.id.toString()
          )) })
        ]
      }
    )
  ] }) });
}
export {
  AdminDashboardPage as default
};
