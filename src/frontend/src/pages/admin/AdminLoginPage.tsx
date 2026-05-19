import { UserRole } from "@/backend";
import { useAuth } from "@/hooks/useAuth";
import { useCallerRole } from "@/hooks/useBackend";
import { Link, useNavigate } from "@tanstack/react-router";
import { BarChart3, Fingerprint, Shield } from "lucide-react";
import { useEffect } from "react";

export default function AdminLoginPage() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const { data: role, isLoading: roleLoading } = useCallerRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && role === UserRole.admin) {
      navigate({ to: "/admin/dashboard" });
    }
  }, [isAuthenticated, role, navigate]);

  const isRoleLoading = isLoading || (isAuthenticated && roleLoading);
  const isNotAdmin =
    isAuthenticated && !roleLoading && !isLoading && role !== UserRole.admin;
  const loading = isRoleLoading;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      {/* Background decoration */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm animate-slide-up">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-primary neon-glow-pink">
            <BarChart3 className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Trend Shorts</h1>
            <p className="text-sm text-muted-foreground">Admin Panel</p>
          </div>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-border bg-card p-7 shadow-xl">
          <div className="mb-6 flex flex-col items-center gap-2 text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">
              Admin Sign In
            </h2>
            <p className="text-sm text-muted-foreground">
              Access is restricted to administrators only. Sign in with Internet
              Identity to continue.
            </p>
          </div>

          {isNotAdmin ? (
            <div className="flex flex-col items-center gap-4 py-2 text-center">
              <p className="text-sm text-destructive font-medium">
                You don't have admin access.
              </p>
              <Link
                to="/"
                data-ocid="admin.login.back_to_app_link"
                className="text-sm text-primary hover:underline"
              >
                Back to app
              </Link>
            </div>
          ) : (
            <button
              type="button"
              data-ocid="admin.login.submit_button"
              disabled={loading}
              onClick={login}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl gradient-primary py-3 text-sm font-semibold text-white shadow-md transition-smooth hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  Verifying…
                </>
              ) : (
                <>
                  <Fingerprint className="h-4 w-4" />
                  Sign In with Internet Identity
                </>
              )}
            </button>
          )}

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Internet Identity is a secure, privacy-preserving authentication
            system on the Internet Computer.
          </p>
        </div>

        {/* Back link */}
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Not an admin?{" "}
          <Link
            to="/"
            data-ocid="admin.login.home_link"
            className="text-primary hover:underline"
          >
            Go back to app
          </Link>
        </p>
      </div>
    </div>
  );
}
