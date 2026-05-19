import { c as createLucideIcon, r as reactExports, _ as useAdminListReports, a5 as useAdminResolveReport, a6 as useAdminDismissReport, j as jsxRuntimeExports } from "./index-DfuXXyf9.js";
import { A as AdminLayout, F as Flag } from "./AdminLayout-CECS9jJs.js";
import { S as Skeleton } from "./skeleton-Br-0bP7W.js";
import { u as ue } from "./index-Bf_-2KhP.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-BEiSN4FB.js";
import "./chart-column-CdlfFCbB.js";
import "./x-RD9v2cIS.js";
import "./users-DLosdweR.js";
import "./film-CavYP9ws.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
const PAGE_SIZE = 10n;
const STATUS_COLORS = {
  open: "bg-destructive/15 text-destructive",
  resolved: "bg-chart-4/15 text-chart-4",
  dismissed: "bg-muted text-muted-foreground"
};
function ReportCard({
  report,
  index,
  onResolve,
  onDismiss
}) {
  const status = String(report.status);
  const isOpen = status === "open";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `admin.reports.item.${index}`,
      className: "rounded-xl border border-border bg-card p-4 space-y-2.5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${report.targetType.toString() === "video" ? "bg-accent/15 text-accent" : "bg-primary/15 text-primary"}`,
                children: String(report.targetType)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_COLORS[status] ?? "bg-muted text-muted-foreground"}`,
                children: status
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground shrink-0", children: [
            "#",
            report.id.toString()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: report.reason }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "Target ID: ",
          report.targetId
        ] }),
        report.adminNote && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground italic", children: [
          "Note: ",
          report.adminNote
        ] }),
        isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": `admin.reports.resolve_button.${index}`,
              onClick: () => onResolve(report.id),
              className: "flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-chart-4/10 py-2 text-xs font-semibold text-chart-4 hover:bg-chart-4/20 transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3.5 w-3.5" }),
                "Resolve"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": `admin.reports.dismiss_button.${index}`,
              onClick: () => onDismiss(report.id),
              className: "flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-muted py-2 text-xs font-semibold text-muted-foreground hover:bg-muted/60 transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5" }),
                "Dismiss"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function AdminReportsPage() {
  const [offset, setOffset] = reactExports.useState(0n);
  const { data: page, isLoading } = useAdminListReports(offset, PAGE_SIZE);
  const { mutate: resolveReport } = useAdminResolveReport();
  const { mutate: dismissReport } = useAdminDismissReport();
  const reports = (page == null ? void 0 : page.items) ?? [];
  function handleResolve(reportId) {
    resolveReport(
      { reportId, adminNote: "Resolved by admin" },
      {
        onSuccess: () => ue.success("Report resolved"),
        onError: () => ue.error("Failed to resolve report")
      }
    );
  }
  function handleDismiss(reportId) {
    dismissReport(
      { reportId, adminNote: "Dismissed by admin" },
      {
        onSuccess: () => ue.success("Report dismissed"),
        onError: () => ue.error("Failed to dismiss report")
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Reports & Moderation", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "h-4 w-4 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: isLoading ? "Loading…" : `${reports.length} reports on this page` })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2", children: isLoading ? Array.from({ length: 4 }, (_, i) => `skeleton-report-${i}`).map(
      (key) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-xl" }, key)
    ) : reports.map((report, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ReportCard,
      {
        report,
        index: i + 1,
        onResolve: handleResolve,
        onDismiss: handleDismiss
      },
      report.id.toString()
    )) }),
    !isLoading && reports.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "admin.reports.empty_state",
        className: "rounded-xl border border-border bg-card py-16 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "mx-auto h-10 w-10 text-muted-foreground mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No reports found" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "admin.reports.pagination_prev",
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
          "data-ocid": "admin.reports.pagination_next",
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
  AdminReportsPage as default
};
