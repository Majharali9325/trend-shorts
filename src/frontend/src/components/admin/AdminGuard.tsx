import { UserRole } from "@/backend";
import { useAuth } from "@/hooks/useAuth";
import { useCallerRole } from "@/hooks/useBackend";
import { Link, useNavigate } from "@tanstack/react-router";
import { ShieldAlert, ShieldX } from "lucide-react";
import { useEffect } from "react";

interface AdminGuardProps {
  children: React.ReactNode;
}

export function AdminGuard({ children }: AdminGuardProps) {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const { data: role, isLoading: roleLoading } = useCallerRole();
  const navigate = useNavigate();

  const isAdmin = role === UserRole.admin;
  const isLoading = authLoading || roleLoading;

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate({ to: "/admin/login" });
    }
  }, [authLoading, isAuthenticated, navigate]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Verifying access…</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-5 rounded-xl border border-border bg-card p-8 text-center max-w-sm mx-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <ShieldAlert className="h-7 w-7 text-muted-foreground" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Authentication Required
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Please sign in with Internet Identity to access the admin panel.
            </p>
          </div>
          <button
            type="button"
            data-ocid="admin.guard.login_button"
            onClick={login}
            className="w-full rounded-lg gradient-primary py-2.5 text-sm font-semibold text-white transition-smooth hover:opacity-90"
          >
            Sign In with Internet Identity
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-5 rounded-xl border border-border bg-card p-8 text-center max-w-sm mx-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
            <ShieldX className="h-7 w-7 text-destructive" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              403 — Access Forbidden
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Your account does not have admin privileges.
            </p>
          </div>
          <Link
            to="/"
            data-ocid="admin.guard.home_link"
            className="text-sm text-primary hover:underline"
          >
            Return to home
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
