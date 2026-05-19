import { Layout } from "@/components/Layout";
import { UserCard, UserCardSkeleton } from "@/components/UserCard";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useSearchUsers } from "@/hooks/useBackend";
import type { UserProfileView } from "@/types";
import { Clock, Hash, Search, TrendingUp, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const TRENDING_HASHTAGS = [
  { tag: "#trending", views: "2.4B views" },
  { tag: "#viral", views: "1.8B views" },
  { tag: "#fyp", views: "956M views" },
  { tag: "#dance", views: "743M views" },
  { tag: "#comedy", views: "612M views" },
  { tag: "#TrendShorts", views: "388M views" },
  { tag: "#vfx", views: "241M views" },
  { tag: "#streetstyle", views: "195M views" },
];

const HISTORY_KEY = "ts_search_history";
const MAX_HISTORY = 5;

function getHistory(): string[] {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function addToHistory(term: string) {
  const prev = getHistory().filter((h) => h !== term);
  const next = [term, ...prev].slice(0, MAX_HISTORY);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
}

function removeFromHistory(term: string) {
  const next = getHistory().filter((h) => h !== term);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
}

function useDebounce(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState<string[]>(getHistory);
  const debouncedQuery = useDebounce(query.trim(), 300);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading } = useSearchUsers(debouncedQuery);
  const results: UserProfileView[] = (data?.items as UserProfileView[]) ?? [];

  const refreshHistory = useCallback(() => {
    setHistory(getHistory());
  }, []);

  const handleSearch = (term: string) => {
    setQuery(term);
    if (term.trim()) {
      addToHistory(term.trim());
      refreshHistory();
    }
  };

  const handleRemoveHistory = (term: string, e: React.MouseEvent) => {
    e.stopPropagation();
    removeFromHistory(term);
    refreshHistory();
  };

  const showEmpty = !debouncedQuery;
  const showLoading = !showEmpty && isLoading;
  const showResults = !showEmpty && !isLoading;
  const hasResults = results.length > 0;

  return (
    <Layout>
      <div
        data-ocid="search.page"
        className="flex-1 flex flex-col content-with-bottom-nav"
      >
        {/* Sticky search header */}
        <div className="sticky top-0 z-20 glass border-b border-border/50 px-4 pt-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              ref={inputRef}
              data-ocid="search.search_input"
              type="text"
              placeholder="Search creators, hashtags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch(query)}
              className="pl-9 pr-9 bg-secondary border-input rounded-full h-11 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/50"
            />
            {query && (
              <button
                data-ocid="search.clear_button"
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full bg-muted-foreground/30 hover:bg-muted-foreground/50 transition-smooth"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <X className="w-3 h-3 text-foreground" />
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* Empty state — trending + recent history */}
          {showEmpty && (
            <div className="animate-fade-in">
              {/* Recent searches */}
              {history.length > 0 && (
                <section data-ocid="search.recent_section" className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                        Recent
                      </span>
                    </div>
                    <button
                      type="button"
                      className="text-xs text-primary hover:text-primary/80 transition-smooth"
                      onClick={() => {
                        localStorage.removeItem(HISTORY_KEY);
                        refreshHistory();
                      }}
                    >
                      Clear all
                    </button>
                  </div>
                  <div className="space-y-1">
                    {history.map((term, i) => (
                      <button
                        key={term}
                        type="button"
                        data-ocid={`search.history_item.${i + 1}`}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-secondary transition-smooth group text-left"
                        onClick={() => handleSearch(term)}
                      >
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                          <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                        </div>
                        <span className="flex-1 text-sm text-foreground">
                          {term}
                        </span>
                        <button
                          type="button"
                          className="opacity-0 group-hover:opacity-100 w-5 h-5 flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth"
                          onClick={(e) => handleRemoveHistory(term, e)}
                          aria-label={`Remove ${term} from history`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Trending hashtags */}
              <section data-ocid="search.trending_section">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                    Trending
                  </span>
                </div>
                <div className="space-y-1">
                  {TRENDING_HASHTAGS.map((item, i) => (
                    <button
                      key={item.tag}
                      type="button"
                      data-ocid={`search.trending_item.${i + 1}`}
                      className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-secondary transition-smooth text-left"
                      onClick={() => handleSearch(item.tag)}
                    >
                      <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 shadow-md">
                        <Hash className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-display font-semibold text-foreground">
                          {item.tag}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.views}
                        </p>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-xs bg-primary/10 text-primary border-primary/20"
                      >
                        Hot
                      </Badge>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* Loading skeletons */}
          {showLoading && (
            <div
              data-ocid="search.loading_state"
              className="space-y-3 animate-fade-in"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton list
                <UserCardSkeleton key={i} />
              ))}
            </div>
          )}

          {/* Results */}
          {showResults && hasResults && (
            <div data-ocid="search.results_list" className="space-y-3">
              <p className="text-xs text-muted-foreground px-1">
                {results.length} result{results.length !== 1 ? "s" : ""} for
                &ldquo;{debouncedQuery}&rdquo;
              </p>
              {results.map((user, i) => (
                <UserCard key={user.id.toString()} user={user} index={i} />
              ))}
            </div>
          )}

          {/* No results empty state */}
          {showResults && !hasResults && (
            <div
              data-ocid="search.empty_state"
              className="flex flex-col items-center justify-center py-20 gap-4 animate-fade-in"
            >
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="font-display font-semibold text-foreground text-lg">
                  No creators found
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  No results for &ldquo;{debouncedQuery}&rdquo;
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Try a different name or username
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
