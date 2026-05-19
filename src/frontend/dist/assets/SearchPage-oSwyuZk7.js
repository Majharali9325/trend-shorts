import { c as createLucideIcon, j as jsxRuntimeExports, l as useNavigate, e as useIsFollowing, g as useFollowUser, h as useUnfollowUser, r as reactExports, B as Button, m as useSearchUsers } from "./index-DfuXXyf9.js";
import { L as Layout } from "./Layout-tLPZh7tr.js";
import { S as Skeleton } from "./skeleton-Br-0bP7W.js";
import { U as Users } from "./users-DLosdweR.js";
import { B as Badge } from "./badge-hsufy8dz.js";
import { I as Input } from "./input-CYQBZfS-.js";
import { S as Search } from "./shield-check-CEBxdnq4.js";
import { X } from "./x-RD9v2cIS.js";
import { T as TrendingUp } from "./trending-up-CHNCZkri.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
  ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
  ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
  ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
];
const Hash = createLucideIcon("hash", __iconNode);
function formatCount(n) {
  const num = Number(n);
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return num.toString();
}
function UserCard({ user, index = 0 }) {
  const navigate = useNavigate();
  const userId = user.id;
  const { data: isFollowing } = useIsFollowing(userId);
  const followMutation = useFollowUser();
  const unfollowMutation = useUnfollowUser();
  const [optimisticFollow, setOptimisticFollow] = reactExports.useState(
    null
  );
  const following = optimisticFollow ?? isFollowing ?? false;
  const isPending = followMutation.isPending || unfollowMutation.isPending;
  const handleFollow = (e) => {
    e.stopPropagation();
    const next = !following;
    setOptimisticFollow(next);
    const mutation = next ? followMutation : unfollowMutation;
    mutation.mutate(userId, {
      onError: () => setOptimisticFollow(!next),
      onSuccess: () => setOptimisticFollow(null)
    });
  };
  const handleNavigate = () => {
    navigate({ to: "/profile/$userId", params: { userId: userId.toString() } });
  };
  const initials = (user.displayName || user.username || "?").slice(0, 2).toUpperCase();
  const avatarColors = [
    "from-pink-500 to-purple-600",
    "from-cyan-500 to-blue-600",
    "from-purple-500 to-pink-600",
    "from-blue-500 to-cyan-600",
    "from-fuchsia-500 to-pink-600"
  ];
  const colorClass = avatarColors[Math.abs(
    userId.toString().split("").reduce((a, c) => a + c.charCodeAt(0), 0)
  ) % avatarColors.length] ?? avatarColors[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      "data-ocid": `search.user_card.${index + 1}`,
      className: "flex items-center gap-3 p-3 rounded-xl bg-card border border-border hover:border-primary/40 transition-smooth cursor-pointer active:scale-[0.98] animate-slide-up w-full text-left",
      style: { animationDelay: `${index * 0.05}s` },
      onClick: handleNavigate,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-12 h-12 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center flex-shrink-0 font-display font-bold text-white text-sm shadow-md`,
            children: initials
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground truncate leading-tight", children: user.displayName || user.username }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground truncate", children: [
            "@",
            user.username
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              formatCount(user.followerCount),
              " followers"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": `search.follow_button.${index + 1}`,
            type: "button",
            size: "sm",
            variant: following ? "outline" : "default",
            className: following ? "border-primary/50 text-primary hover:bg-primary/10 min-w-[88px]" : "gradient-primary text-white border-0 neon-glow-pink min-w-[88px] hover:opacity-90",
            disabled: isPending,
            onClick: handleFollow,
            children: following ? "Following" : "Follow"
          }
        )
      ]
    }
  );
}
function UserCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 rounded-xl bg-card border border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-12 h-12 rounded-full flex-shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-[88px] rounded-md" })
  ] });
}
const TRENDING_HASHTAGS = [
  { tag: "#trending", views: "2.4B views" },
  { tag: "#viral", views: "1.8B views" },
  { tag: "#fyp", views: "956M views" },
  { tag: "#dance", views: "743M views" },
  { tag: "#comedy", views: "612M views" },
  { tag: "#TrendShorts", views: "388M views" },
  { tag: "#vfx", views: "241M views" },
  { tag: "#streetstyle", views: "195M views" }
];
const HISTORY_KEY = "ts_search_history";
const MAX_HISTORY = 5;
function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
  } catch {
    return [];
  }
}
function addToHistory(term) {
  const prev = getHistory().filter((h) => h !== term);
  const next = [term, ...prev].slice(0, MAX_HISTORY);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
}
function removeFromHistory(term) {
  const next = getHistory().filter((h) => h !== term);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
}
function useDebounce(value, delay) {
  const [debounced, setDebounced] = reactExports.useState(value);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
function SearchPage() {
  const [query, setQuery] = reactExports.useState("");
  const [history, setHistory] = reactExports.useState(getHistory);
  const debouncedQuery = useDebounce(query.trim(), 300);
  const inputRef = reactExports.useRef(null);
  const { data, isLoading } = useSearchUsers(debouncedQuery);
  const results = (data == null ? void 0 : data.items) ?? [];
  const refreshHistory = reactExports.useCallback(() => {
    setHistory(getHistory());
  }, []);
  const handleSearch = (term) => {
    setQuery(term);
    if (term.trim()) {
      addToHistory(term.trim());
      refreshHistory();
    }
  };
  const handleRemoveHistory = (term, e) => {
    e.stopPropagation();
    removeFromHistory(term);
    refreshHistory();
  };
  const showEmpty = !debouncedQuery;
  const showLoading = !showEmpty && isLoading;
  const showResults = !showEmpty && !isLoading;
  const hasResults = results.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "search.page",
      className: "flex-1 flex flex-col content-with-bottom-nav",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-20 glass border-b border-border/50 px-4 pt-4 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              ref: inputRef,
              "data-ocid": "search.search_input",
              type: "text",
              placeholder: "Search creators, hashtags...",
              value: query,
              onChange: (e) => setQuery(e.target.value),
              onKeyDown: (e) => e.key === "Enter" && handleSearch(query),
              className: "pl-9 pr-9 bg-secondary border-input rounded-full h-11 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/50"
            }
          ),
          query && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              "data-ocid": "search.clear_button",
              type: "button",
              className: "absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full bg-muted-foreground/30 hover:bg-muted-foreground/50 transition-smooth",
              onClick: () => setQuery(""),
              "aria-label": "Clear search",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3 text-foreground" })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-4 py-4 space-y-4", children: [
          showEmpty && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-fade-in", children: [
            history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "search.recent_section", className: "mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wide", children: "Recent" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "text-xs text-primary hover:text-primary/80 transition-smooth",
                    onClick: () => {
                      localStorage.removeItem(HISTORY_KEY);
                      refreshHistory();
                    },
                    children: "Clear all"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: history.map((term, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": `search.history_item.${i + 1}`,
                  className: "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-secondary transition-smooth group text-left",
                  onClick: () => handleSearch(term),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-muted-foreground" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm text-foreground", children: term }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "opacity-0 group-hover:opacity-100 w-5 h-5 flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth",
                        onClick: (e) => handleRemoveHistory(term, e),
                        "aria-label": `Remove ${term} from history`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                      }
                    )
                  ]
                },
                term
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "search.trending_section", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wide", children: "Trending" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: TRENDING_HASHTAGS.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": `search.trending_item.${i + 1}`,
                  className: "w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-secondary transition-smooth text-left",
                  onClick: () => handleSearch(item.tag),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "w-4 h-4 text-white" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: item.tag }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.views })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "secondary",
                        className: "text-xs bg-primary/10 text-primary border-primary/20",
                        children: "Hot"
                      }
                    )
                  ]
                },
                item.tag
              )) })
            ] })
          ] }),
          showLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "search.loading_state",
              className: "space-y-3 animate-fade-in",
              children: Array.from({ length: 5 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton list
                /* @__PURE__ */ jsxRuntimeExports.jsx(UserCardSkeleton, {}, i)
              ))
            }
          ),
          showResults && hasResults && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "search.results_list", className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground px-1", children: [
              results.length,
              " result",
              results.length !== 1 ? "s" : "",
              " for “",
              debouncedQuery,
              "”"
            ] }),
            results.map((user, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(UserCard, { user, index: i }, user.id.toString()))
          ] }),
          showResults && !hasResults && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "search.empty_state",
              className: "flex flex-col items-center justify-center py-20 gap-4 animate-fade-in",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-secondary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-8 h-8 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-lg", children: "No creators found" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                    "No results for “",
                    debouncedQuery,
                    "”"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Try a different name or username" })
                ] })
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
export {
  SearchPage as default
};
