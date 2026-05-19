import { useAuth } from "@/hooks/useAuth";
import { useUnreadNotificationCount } from "@/hooks/useBackend";
import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, Home, PlusSquare, Search, User } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", path: "/", icon: Home },
  { label: "Search", path: "/search", icon: Search },
  { label: "Upload", path: "/upload", icon: PlusSquare, isUpload: true },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Profile", path: "/profile", icon: User },
] as const;

export function BottomNav() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { isAuthenticated } = useAuth();
  const { data: unreadCount } = useUnreadNotificationCount();

  function isActive(path: string) {
    if (path === "/") return currentPath === "/";
    return currentPath.startsWith(path);
  }

  return (
    <nav
      data-ocid="bottom_nav"
      className="fixed bottom-0 left-0 right-0 z-50 glass safe-area-bottom"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-around px-2 h-16">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;
          const isUpload = "isUpload" in item && item.isUpload;

          return (
            <Link
              key={item.path}
              to={item.path}
              data-ocid={`nav.${item.label.toLowerCase()}_link`}
              className="relative flex flex-col items-center justify-center flex-1 py-2 group"
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
            >
              {isUpload ? (
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full gradient-primary neon-glow-pink opacity-90" />
                  <Icon
                    className="relative z-10 w-5 h-5 text-white"
                    strokeWidth={2.5}
                  />
                </div>
              ) : (
                <>
                  <div className="relative">
                    <Icon
                      className={`w-6 h-6 transition-smooth ${
                        active
                          ? "text-primary drop-shadow-[0_0_8px_oklch(0.68_0.28_343)]"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                      strokeWidth={active ? 2.5 : 2}
                    />
                    {item.label === "Notifications" &&
                    isAuthenticated &&
                    unreadCount &&
                    unreadCount > 0n ? (
                      <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-0.5 rounded-full gradient-primary text-white text-[9px] font-bold flex items-center justify-center">
                        {unreadCount > 99n ? "99+" : unreadCount.toString()}
                      </span>
                    ) : null}
                  </div>
                  <span
                    className={`text-[10px] mt-1 font-medium transition-smooth ${
                      active
                        ? "text-primary"
                        : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                  {active && !isUpload && (
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-primary" />
                  )}
                </>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
