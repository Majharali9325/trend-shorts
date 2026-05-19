import { c as createLucideIcon, r as reactExports, Y as useAdminListUsers, a0 as useAdminBanUser, a1 as useAdminUnbanUser, a2 as useAdminDeleteUser, a3 as useAdminSendWarning, j as jsxRuntimeExports, $ as TriangleAlert } from "./index-DfuXXyf9.js";
import { A as AdminLayout } from "./AdminLayout-CECS9jJs.js";
import { S as Skeleton } from "./skeleton-Br-0bP7W.js";
import { u as ue } from "./index-Bf_-2KhP.js";
import { S as Search, a as ShieldCheck } from "./shield-check-CEBxdnq4.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-BEiSN4FB.js";
import { T as Trash2 } from "./trash-2-Dr-K7Ntw.js";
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
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
];
const Ban = createLucideIcon("ban", __iconNode);
const PAGE_SIZE = 10n;
function UserRow({
  user,
  index,
  onBan,
  onUnban,
  onDelete,
  onWarn
}) {
  var _a, _b;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      "data-ocid": `admin.users.item.${index}`,
      className: "border-b border-border last:border-0 hover:bg-muted/40 transition-smooth",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold", children: (((_a = user.displayName) == null ? void 0 : _a[0]) ?? ((_b = user.username) == null ? void 0 : _b[0]) ?? "U").toUpperCase() }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-medium text-foreground", children: user.displayName || user.username || "Unknown" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "truncate text-xs text-muted-foreground", children: [
              "@",
              user.username
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-xs text-muted-foreground hidden sm:table-cell", children: [
          Number(user.followerCount),
          " followers"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: user.isBanned ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive", children: "Banned" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full bg-chart-4/15 px-2 py-0.5 text-xs font-medium text-chart-4", children: "Active" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `admin.users.warn_button.${index}`,
              title: "Send warning",
              onClick: () => onWarn(user.id.toString()),
              className: "rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3.5 w-3.5" })
            }
          ),
          user.isBanned ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `admin.users.unban_button.${index}`,
              title: "Unban user",
              onClick: () => onUnban(user.id.toString()),
              className: "rounded p-1.5 text-muted-foreground hover:bg-chart-4/20 hover:text-chart-4 transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-3.5 w-3.5" })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `admin.users.ban_button.${index}`,
              title: "Ban user",
              onClick: () => onBan(user.id.toString()),
              className: "rounded p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ban, { className: "h-3.5 w-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `admin.users.delete_button.${index}`,
              title: "Delete user",
              onClick: () => onDelete(user.id.toString()),
              className: "rounded p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
            }
          )
        ] }) })
      ]
    }
  );
}
function AdminUsersPage() {
  const [offset, setOffset] = reactExports.useState(0n);
  const [search, setSearch] = reactExports.useState("");
  const [warningTarget, setWarningTarget] = reactExports.useState(null);
  const [warningMsg, setWarningMsg] = reactExports.useState("");
  const { data: page, isLoading } = useAdminListUsers(offset, PAGE_SIZE);
  const { mutate: banUser } = useAdminBanUser();
  const { mutate: unbanUser } = useAdminUnbanUser();
  const { mutate: deleteUser } = useAdminDeleteUser();
  const { mutate: sendWarning, isPending: warnPending } = useAdminSendWarning();
  const users = (page == null ? void 0 : page.items) ?? [];
  const filtered = search ? users.filter(
    (u) => {
      var _a, _b;
      return ((_a = u.username) == null ? void 0 : _a.toLowerCase().includes(search.toLowerCase())) || ((_b = u.displayName) == null ? void 0 : _b.toLowerCase().includes(search.toLowerCase()));
    }
  ) : users;
  function handleBan(id) {
    const user = users.find((u) => u.id.toString() === id);
    if (!user) return;
    banUser(user.id, {
      onSuccess: () => ue.success("User banned"),
      onError: () => ue.error("Failed to ban user")
    });
  }
  function handleUnban(id) {
    const user = users.find((u) => u.id.toString() === id);
    if (!user) return;
    unbanUser(user.id, {
      onSuccess: () => ue.success("User unbanned"),
      onError: () => ue.error("Failed to unban user")
    });
  }
  function handleDelete(id) {
    const user = users.find((u) => u.id.toString() === id);
    if (!user) return;
    if (!confirm(
      `Delete user ${user.displayName || user.username}? This cannot be undone.`
    ))
      return;
    deleteUser(user.id, {
      onSuccess: () => ue.success("User deleted"),
      onError: () => ue.error("Failed to delete user")
    });
  }
  function handleWarnSubmit() {
    const user = users.find((u) => u.id.toString() === warningTarget);
    if (!user || !warningMsg.trim()) return;
    sendWarning(
      { userId: user.id, message: warningMsg },
      {
        onSuccess: () => {
          ue.success("Warning sent");
          setWarningTarget(null);
          setWarningMsg("");
        },
        onError: () => ue.error("Failed to send warning")
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { title: "User Management", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4 shrink-0 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            "data-ocid": "admin.users.search_input",
            placeholder: "Search users by name or username…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "User" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:table-cell", children: "Followers" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide text-right", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? Array.from({ length: 5 }, (_, i) => `skeleton-row-${i}`).map(
            (key) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "tr",
              {
                className: "border-b border-border last:border-0",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", colSpan: 4, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" }) })
              },
              key
            )
          ) : filtered.map((user, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            UserRow,
            {
              user,
              index: i + 1,
              onBan: handleBan,
              onUnban: handleUnban,
              onDelete: handleDelete,
              onWarn: (id) => setWarningTarget(id)
            },
            user.id.toString()
          )) })
        ] }),
        !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "data-ocid": "admin.users.empty_state",
            className: "py-12 text-center text-sm text-muted-foreground",
            children: "No users found"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "admin.users.pagination_prev",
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
            "data-ocid": "admin.users.pagination_next",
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
    ] }),
    warningTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4",
        "data-ocid": "admin.users.warning_dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-base font-semibold text-foreground", children: "Send Warning" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              "data-ocid": "admin.users.warning_textarea",
              rows: 4,
              className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none resize-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground",
              placeholder: "Warning message…",
              value: warningMsg,
              onChange: (e) => setWarningMsg(e.target.value)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "admin.users.warning_cancel_button",
                onClick: () => {
                  setWarningTarget(null);
                  setWarningMsg("");
                },
                className: "flex-1 rounded-xl border border-border py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted transition-smooth",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "admin.users.warning_confirm_button",
                disabled: !warningMsg.trim() || warnPending,
                onClick: handleWarnSubmit,
                className: "flex-1 rounded-xl gradient-primary py-2.5 text-sm font-semibold text-white disabled:opacity-50 transition-smooth",
                children: warnPending ? "Sending…" : "Send Warning"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  AdminUsersPage as default
};
