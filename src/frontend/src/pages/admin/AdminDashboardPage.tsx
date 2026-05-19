import { AdminLayout } from "@/components/admin/AdminLayout";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdminDashboardStats,
  useAdminListReports,
  useAdminListUsers,
  useAdminListVideos,
} from "@/hooks/useBackend";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, Film, TrendingUp, Users } from "lucide-react";

function StatCard({
  label,
  value,
  icon: Icon,
  accent,
  isLoading,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  isLoading: boolean;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 flex items-start gap-4">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent}`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        {isLoading ? (
          <Skeleton className="mt-1.5 h-7 w-20" />
        ) : (
          <p className="text-2xl font-bold text-foreground">{value}</p>
        )}
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { data: stats, isLoading: statsLoading } = useAdminDashboardStats();
  const { data: usersPage } = useAdminListUsers(0n, 5n);
  const { data: videosPage } = useAdminListVideos(0n, 5n);
  const { data: reportsPage } = useAdminListReports(0n, 5n);

  const statCards = [
    {
      label: "Total Users",
      value: stats ? Number(stats.totalUsers).toLocaleString() : "—",
      icon: Users,
      accent: "bg-primary/15 text-primary",
    },
    {
      label: "Total Videos",
      value: stats ? Number(stats.totalVideos).toLocaleString() : "—",
      icon: Film,
      accent: "bg-accent/15 text-accent",
    },
    {
      label: "Total Reports",
      value: stats ? Number(stats.totalReports).toLocaleString() : "—",
      icon: AlertTriangle,
      accent: "bg-destructive/15 text-destructive",
    },
    {
      label: "Open Reports",
      value: stats ? Number(stats.openReports).toLocaleString() : "—",
      icon: TrendingUp,
      accent: "bg-chart-4/15 text-chart-4",
    },
  ];

  const recentUsers = usersPage?.items ?? [];
  const recentVideos = videosPage?.items ?? [];
  const openReports = (reportsPage?.items ?? []).filter(
    (r) => r.status.toString() === "open",
  );

  return (
    <AdminLayout title="Dashboard">
      <div className="space-y-6 max-w-5xl">
        {/* Stats grid */}
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          data-ocid="admin.dashboard.stats_panel"
        >
          {statCards.map((card) => (
            <StatCard key={card.label} {...card} isLoading={statsLoading} />
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Recent users */}
          <div
            className="rounded-xl border border-border bg-card p-5"
            data-ocid="admin.dashboard.recent_users_panel"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">
                Recent Users
              </h3>
              <Link
                to="/admin/users"
                className="text-xs text-primary hover:underline"
              >
                View all
              </Link>
            </div>
            {recentUsers.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No users yet
              </p>
            ) : (
              <ul className="space-y-2">
                {recentUsers.slice(0, 5).map((user, i) => (
                  <li
                    key={user.id.toString()}
                    data-ocid={`admin.dashboard.user_item.${i + 1}`}
                    className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted transition-smooth"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold">
                      {(
                        user.displayName?.[0] ??
                        user.username?.[0] ??
                        "U"
                      ).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {user.displayName || user.username}
                      </p>
                      {user.isBanned && (
                        <span className="text-xs text-destructive">Banned</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Recent reports */}
          <div
            className="rounded-xl border border-border bg-card p-5"
            data-ocid="admin.dashboard.recent_reports_panel"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">
                Open Reports
              </h3>
              <Link
                to="/admin/reports"
                className="text-xs text-primary hover:underline"
              >
                View all
              </Link>
            </div>
            {openReports.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No open reports
              </p>
            ) : (
              <ul className="space-y-2">
                {openReports.slice(0, 5).map((report, i) => (
                  <li
                    key={report.id.toString()}
                    data-ocid={`admin.dashboard.report_item.${i + 1}`}
                    className="flex items-start gap-3 rounded-lg p-2 hover:bg-muted transition-smooth"
                  >
                    <span className="mt-0.5 inline-flex items-center rounded-full bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive">
                      {String(report.targetType)}
                    </span>
                    <p className="truncate text-sm text-foreground">
                      {report.reason}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Recent videos */}
        <div
          className="rounded-xl border border-border bg-card p-5"
          data-ocid="admin.dashboard.recent_videos_panel"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">
              Recent Videos
            </h3>
            <Link
              to="/admin/videos"
              className="text-xs text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          {recentVideos.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No videos yet
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {recentVideos.slice(0, 5).map((video, i) => (
                <li
                  key={video.id.toString()}
                  data-ocid={`admin.dashboard.video_item.${i + 1}`}
                  className="flex items-center gap-3 py-2.5"
                >
                  <Film className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {video.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {Number(video.likeCount)} likes ·{" "}
                      {Number(video.commentCount)} comments
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
