import { useCallerRole } from "@/hooks/useBackend";
import { UserRole } from "@/types";
import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { ErrorBoundary } from "./ErrorBoundary";

interface LayoutProps {
  children: ReactNode;
  /** If true, removes the bottom padding buffer (e.g. for full-screen video views) */
  fullscreen?: boolean;
  /** Optional header element */
  header?: ReactNode;
}

export function Layout({ children, fullscreen = false, header }: LayoutProps) {
  const { data: role } = useCallerRole();
  const isAdmin = role === UserRole.admin;

  return (
    <div className="relative min-h-screen bg-background flex flex-col">
      {(header || isAdmin) && (
        <header className="sticky top-0 z-40 glass border-b border-border/50">
          <div className="flex items-center justify-between px-4 h-12">
            <div className="flex-1">{header}</div>
            {isAdmin && (
              <Link
                to="/admin/login"
                data-ocid="nav.admin_link"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold gradient-primary text-white neon-glow-pink transition-smooth hover:scale-105 active:scale-95"
                aria-label="Admin Panel"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin
              </Link>
            )}
          </div>
        </header>
      )}
      <main
        className={`flex-1 flex flex-col ${
          fullscreen ? "" : "content-with-bottom-nav"
        }`}
      >
        <ErrorBoundary>{children}</ErrorBoundary>
      </main>
      <BottomNav />
    </div>
  );
}
