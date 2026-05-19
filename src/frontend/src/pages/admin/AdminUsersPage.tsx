import { AdminLayout } from "@/components/admin/AdminLayout";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdminBanUser,
  useAdminDeleteUser,
  useAdminListUsers,
  useAdminSendWarning,
  useAdminUnbanUser,
} from "@/hooks/useBackend";
import type { UserProfileView } from "@/types";
import {
  AlertTriangle,
  Ban,
  ChevronLeft,
  ChevronRight,
  Search,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const PAGE_SIZE = 10n;

function UserRow({
  user,
  index,
  onBan,
  onUnban,
  onDelete,
  onWarn,
}: {
  user: UserProfileView;
  index: number;
  onBan: (id: string) => void;
  onUnban: (id: string) => void;
  onDelete: (id: string) => void;
  onWarn: (id: string) => void;
}) {
  return (
    <tr
      data-ocid={`admin.users.item.${index}`}
      className="border-b border-border last:border-0 hover:bg-muted/40 transition-smooth"
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold">
            {(user.displayName?.[0] ?? user.username?.[0] ?? "U").toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">
              {user.displayName || user.username || "Unknown"}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              @{user.username}
            </p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-xs text-muted-foreground hidden sm:table-cell">
        {Number(user.followerCount)} followers
      </td>
      <td className="px-4 py-3">
        {user.isBanned ? (
          <span className="inline-flex items-center rounded-full bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive">
            Banned
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full bg-chart-4/15 px-2 py-0.5 text-xs font-medium text-chart-4">
            Active
          </span>
        )}
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            data-ocid={`admin.users.warn_button.${index}`}
            title="Send warning"
            onClick={() => onWarn(user.id.toString())}
            className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
          </button>
          {user.isBanned ? (
            <button
              type="button"
              data-ocid={`admin.users.unban_button.${index}`}
              title="Unban user"
              onClick={() => onUnban(user.id.toString())}
              className="rounded p-1.5 text-muted-foreground hover:bg-chart-4/20 hover:text-chart-4 transition-smooth"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              data-ocid={`admin.users.ban_button.${index}`}
              title="Ban user"
              onClick={() => onBan(user.id.toString())}
              className="rounded p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-smooth"
            >
              <Ban className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            data-ocid={`admin.users.delete_button.${index}`}
            title="Delete user"
            onClick={() => onDelete(user.id.toString())}
            className="rounded p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-smooth"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function AdminUsersPage() {
  const [offset, setOffset] = useState(0n);
  const [search, setSearch] = useState("");
  const [warningTarget, setWarningTarget] = useState<string | null>(null);
  const [warningMsg, setWarningMsg] = useState("");

  const { data: page, isLoading } = useAdminListUsers(offset, PAGE_SIZE);
  const { mutate: banUser } = useAdminBanUser();
  const { mutate: unbanUser } = useAdminUnbanUser();
  const { mutate: deleteUser } = useAdminDeleteUser();
  const { mutate: sendWarning, isPending: warnPending } = useAdminSendWarning();

  const users = page?.items ?? [];
  const filtered = search
    ? users.filter(
        (u) =>
          u.username?.toLowerCase().includes(search.toLowerCase()) ||
          u.displayName?.toLowerCase().includes(search.toLowerCase()),
      )
    : users;

  function handleBan(id: string) {
    // We need Principal from string — pass the id as-is from the profile
    const user = users.find((u) => u.id.toString() === id);
    if (!user) return;
    banUser(user.id, {
      onSuccess: () => toast.success("User banned"),
      onError: () => toast.error("Failed to ban user"),
    });
  }

  function handleUnban(id: string) {
    const user = users.find((u) => u.id.toString() === id);
    if (!user) return;
    unbanUser(user.id, {
      onSuccess: () => toast.success("User unbanned"),
      onError: () => toast.error("Failed to unban user"),
    });
  }

  function handleDelete(id: string) {
    const user = users.find((u) => u.id.toString() === id);
    if (!user) return;
    if (
      !confirm(
        `Delete user ${user.displayName || user.username}? This cannot be undone.`,
      )
    )
      return;
    deleteUser(user.id, {
      onSuccess: () => toast.success("User deleted"),
      onError: () => toast.error("Failed to delete user"),
    });
  }

  function handleWarnSubmit() {
    const user = users.find((u) => u.id.toString() === warningTarget);
    if (!user || !warningMsg.trim()) return;
    sendWarning(
      { userId: user.id, message: warningMsg },
      {
        onSuccess: () => {
          toast.success("Warning sent");
          setWarningTarget(null);
          setWarningMsg("");
        },
        onError: () => toast.error("Failed to send warning"),
      },
    );
  }

  return (
    <AdminLayout title="User Management">
      <div className="max-w-5xl space-y-4">
        {/* Search bar */}
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            type="text"
            data-ocid="admin.users.search_input"
            placeholder="Search users by name or username…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  User
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:table-cell">
                  Followers
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Status
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? Array.from({ length: 5 }, (_, i) => `skeleton-row-${i}`).map(
                    (key) => (
                      <tr
                        key={key}
                        className="border-b border-border last:border-0"
                      >
                        <td className="px-4 py-3" colSpan={4}>
                          <Skeleton className="h-8 w-full" />
                        </td>
                      </tr>
                    ),
                  )
                : filtered.map((user, i) => (
                    <UserRow
                      key={user.id.toString()}
                      user={user}
                      index={i + 1}
                      onBan={handleBan}
                      onUnban={handleUnban}
                      onDelete={handleDelete}
                      onWarn={(id) => setWarningTarget(id)}
                    />
                  ))}
            </tbody>
          </table>

          {!isLoading && filtered.length === 0 && (
            <div
              data-ocid="admin.users.empty_state"
              className="py-12 text-center text-sm text-muted-foreground"
            >
              No users found
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            data-ocid="admin.users.pagination_prev"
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
            data-ocid="admin.users.pagination_next"
            disabled={!page?.nextOffset}
            onClick={() => page?.nextOffset && setOffset(page.nextOffset)}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40 transition-smooth"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Warning dialog */}
      {warningTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          data-ocid="admin.users.warning_dialog"
        >
          <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-xl">
            <h3 className="mb-3 text-base font-semibold text-foreground">
              Send Warning
            </h3>
            <textarea
              data-ocid="admin.users.warning_textarea"
              rows={4}
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none resize-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
              placeholder="Warning message…"
              value={warningMsg}
              onChange={(e) => setWarningMsg(e.target.value)}
            />
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                data-ocid="admin.users.warning_cancel_button"
                onClick={() => {
                  setWarningTarget(null);
                  setWarningMsg("");
                }}
                className="flex-1 rounded-xl border border-border py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted transition-smooth"
              >
                Cancel
              </button>
              <button
                type="button"
                data-ocid="admin.users.warning_confirm_button"
                disabled={!warningMsg.trim() || warnPending}
                onClick={handleWarnSubmit}
                className="flex-1 rounded-xl gradient-primary py-2.5 text-sm font-semibold text-white disabled:opacity-50 transition-smooth"
              >
                {warnPending ? "Sending…" : "Send Warning"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
