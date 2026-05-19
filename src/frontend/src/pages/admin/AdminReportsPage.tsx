import { AdminLayout } from "@/components/admin/AdminLayout";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdminDismissReport,
  useAdminListReports,
  useAdminResolveReport,
} from "@/hooks/useBackend";
import type { ReportView } from "@/types";
import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Flag,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const PAGE_SIZE = 10n;

const STATUS_COLORS: Record<string, string> = {
  open: "bg-destructive/15 text-destructive",
  resolved: "bg-chart-4/15 text-chart-4",
  dismissed: "bg-muted text-muted-foreground",
};

function ReportCard({
  report,
  index,
  onResolve,
  onDismiss,
}: {
  report: ReportView;
  index: number;
  onResolve: (id: bigint) => void;
  onDismiss: (id: bigint) => void;
}) {
  const status = String(report.status);
  const isOpen = status === "open";

  return (
    <div
      data-ocid={`admin.reports.item.${index}`}
      className="rounded-xl border border-border bg-card p-4 space-y-2.5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
              report.targetType.toString() === "video"
                ? "bg-accent/15 text-accent"
                : "bg-primary/15 text-primary"
            }`}
          >
            {String(report.targetType)}
          </span>
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_COLORS[status] ?? "bg-muted text-muted-foreground"}`}
          >
            {status}
          </span>
        </div>
        <span className="text-xs text-muted-foreground shrink-0">
          #{report.id.toString()}
        </span>
      </div>

      <p className="text-sm font-medium text-foreground">{report.reason}</p>
      <p className="text-xs text-muted-foreground">
        Target ID: {report.targetId}
      </p>

      {report.adminNote && (
        <p className="text-xs text-muted-foreground italic">
          Note: {report.adminNote}
        </p>
      )}

      {isOpen && (
        <div className="flex gap-2 pt-1">
          <button
            type="button"
            data-ocid={`admin.reports.resolve_button.${index}`}
            onClick={() => onResolve(report.id)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-chart-4/10 py-2 text-xs font-semibold text-chart-4 hover:bg-chart-4/20 transition-smooth"
          >
            <CheckCircle className="h-3.5 w-3.5" />
            Resolve
          </button>
          <button
            type="button"
            data-ocid={`admin.reports.dismiss_button.${index}`}
            onClick={() => onDismiss(report.id)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-muted py-2 text-xs font-semibold text-muted-foreground hover:bg-muted/60 transition-smooth"
          >
            <XCircle className="h-3.5 w-3.5" />
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
}

export default function AdminReportsPage() {
  const [offset, setOffset] = useState(0n);
  const { data: page, isLoading } = useAdminListReports(offset, PAGE_SIZE);
  const { mutate: resolveReport } = useAdminResolveReport();
  const { mutate: dismissReport } = useAdminDismissReport();

  const reports = page?.items ?? [];

  function handleResolve(reportId: bigint) {
    resolveReport(
      { reportId, adminNote: "Resolved by admin" },
      {
        onSuccess: () => toast.success("Report resolved"),
        onError: () => toast.error("Failed to resolve report"),
      },
    );
  }

  function handleDismiss(reportId: bigint) {
    dismissReport(
      { reportId, adminNote: "Dismissed by admin" },
      {
        onSuccess: () => toast.success("Report dismissed"),
        onError: () => toast.error("Failed to dismiss report"),
      },
    );
  }

  return (
    <AdminLayout title="Reports & Moderation">
      <div className="max-w-3xl space-y-4">
        <div className="flex items-center gap-2">
          <Flag className="h-4 w-4 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            {isLoading ? "Loading…" : `${reports.length} reports on this page`}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {isLoading
            ? Array.from({ length: 4 }, (_, i) => `skeleton-report-${i}`).map(
                (key) => (
                  <Skeleton key={key} className="h-32 w-full rounded-xl" />
                ),
              )
            : reports.map((report, i) => (
                <ReportCard
                  key={report.id.toString()}
                  report={report}
                  index={i + 1}
                  onResolve={handleResolve}
                  onDismiss={handleDismiss}
                />
              ))}
        </div>

        {!isLoading && reports.length === 0 && (
          <div
            data-ocid="admin.reports.empty_state"
            className="rounded-xl border border-border bg-card py-16 text-center"
          >
            <Flag className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground">No reports found</p>
          </div>
        )}

        <div className="flex items-center justify-between">
          <button
            type="button"
            data-ocid="admin.reports.pagination_prev"
            disabled={offset === 0n}
            onClick={() =>
              setOffset((o) => (o >= PAGE_SIZE ? o - PAGE_SIZE : 0n))
            }
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40 transition-smooth"
          >
            <ChevronLeft className="h-4 w-4" /> Prev
          </button>
          <button
            type="button"
            data-ocid="admin.reports.pagination_next"
            disabled={!page?.nextOffset}
            onClick={() => page?.nextOffset && setOffset(page.nextOffset)}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40 transition-smooth"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
