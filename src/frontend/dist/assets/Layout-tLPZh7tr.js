import { c as createLucideIcon, T as useRouterState, u as useAuth, V as useUnreadNotificationCount, j as jsxRuntimeExports, L as Link, F as useCallerRole, U as UserRole, W as ErrorBoundary } from "./index-DfuXXyf9.js";
import { S as Search, a as ShieldCheck } from "./shield-check-CEBxdnq4.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const SquarePlus = createLucideIcon("square-plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
const NAV_ITEMS = [
  { label: "Home", path: "/", icon: House },
  { label: "Search", path: "/search", icon: Search },
  { label: "Upload", path: "/upload", icon: SquarePlus, isUpload: true },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Profile", path: "/profile", icon: User }
];
function BottomNav() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { isAuthenticated } = useAuth();
  const { data: unreadCount } = useUnreadNotificationCount();
  function isActive(path) {
    if (path === "/") return currentPath === "/";
    return currentPath.startsWith(path);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "nav",
    {
      "data-ocid": "bottom_nav",
      className: "fixed bottom-0 left-0 right-0 z-50 glass safe-area-bottom",
      "aria-label": "Main navigation",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-around px-2 h-16", children: NAV_ITEMS.map((item) => {
        const active = isActive(item.path);
        const Icon = item.icon;
        const isUpload = "isUpload" in item && item.isUpload;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: item.path,
            "data-ocid": `nav.${item.label.toLowerCase()}_link`,
            className: "relative flex flex-col items-center justify-center flex-1 py-2 group",
            "aria-label": item.label,
            "aria-current": active ? "page" : void 0,
            children: isUpload ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-12 h-12 flex items-center justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full gradient-primary neon-glow-pink opacity-90" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Icon,
                {
                  className: "relative z-10 w-5 h-5 text-white",
                  strokeWidth: 2.5
                }
              )
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Icon,
                  {
                    className: `w-6 h-6 transition-smooth ${active ? "text-primary drop-shadow-[0_0_8px_oklch(0.68_0.28_343)]" : "text-muted-foreground group-hover:text-foreground"}`,
                    strokeWidth: active ? 2.5 : 2
                  }
                ),
                item.label === "Notifications" && isAuthenticated && unreadCount && unreadCount > 0n ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 min-w-[16px] h-4 px-0.5 rounded-full gradient-primary text-white text-[9px] font-bold flex items-center justify-center", children: unreadCount > 99n ? "99+" : unreadCount.toString() }) : null
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-[10px] mt-1 font-medium transition-smooth ${active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`,
                  children: item.label
                }
              ),
              active && !isUpload && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-primary" })
            ] })
          },
          item.path
        );
      }) })
    }
  );
}
function Layout({ children, fullscreen = false, header }) {
  const { data: role } = useCallerRole();
  const isAdmin = role === UserRole.admin;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen bg-background flex flex-col", children: [
    (header || isAdmin) && /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 glass border-b border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 h-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", children: header }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/admin/login",
          "data-ocid": "nav.admin_link",
          className: "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold gradient-primary text-white neon-glow-pink transition-smooth hover:scale-105 active:scale-95",
          "aria-label": "Admin Panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3.5 h-3.5" }),
            "Admin"
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "main",
      {
        className: `flex-1 flex flex-col ${fullscreen ? "" : "content-with-bottom-nav"}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorBoundary, { children })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
  ] });
}
export {
  Bell as B,
  Layout as L
};
