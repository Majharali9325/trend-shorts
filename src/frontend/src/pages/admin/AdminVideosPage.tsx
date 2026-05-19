import { AdminLayout } from "@/components/admin/AdminLayout";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminDeleteVideo, useAdminListVideos } from "@/hooks/useBackend";
import type { VideoView } from "@/types";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  MessageSquare,
  ThumbsUp,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const PAGE_SIZE = 12n;

function VideoCard({
  video,
  index,
  onDelete,
}: { video: VideoView; index: number; onDelete: () => void }) {
  return (
    <div
      data-ocid={`admin.videos.item.${index}`}
      className="flex items-start gap-3 rounded-xl border border-border bg-card p-3 hover:bg-muted/20 transition-smooth"
    >
      {/* Thumbnail placeholder */}
      <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Film className="h-6 w-6 text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">
          {video.title}
        </p>
        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
          {video.description || "No description"}
        </p>
        <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <ThumbsUp className="h-3 w-3" />
            {Number(video.likeCount)}
          </span>
          <span className="flex items-center gap-1">
            <MessageSquare className="h-3 w-3" />
            {Number(video.commentCount)}
          </span>
          <span>{Math.floor(Number(video.duration) / 1_000_000_000)}s</span>
        </div>
      </div>
      <button
        type="button"
        data-ocid={`admin.videos.delete_button.${index}`}
        title="Delete video"
        onClick={onDelete}
        className="shrink-0 rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-smooth"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function AdminVideosPage() {
  const [offset, setOffset] = useState(0n);
  const { data: page, isLoading } = useAdminListVideos(offset, PAGE_SIZE);
  const { mutate: deleteVideo } = useAdminDeleteVideo();

  const videos = page?.items ?? [];

  function handleDelete(video: VideoView) {
    if (!confirm(`Delete "${video.title}"? This cannot be undone.`)) return;
    deleteVideo(video.id, {
      onSuccess: () => toast.success("Video deleted"),
      onError: () => toast.error("Failed to delete video"),
    });
  }

  return (
    <AdminLayout title="Video Management">
      <div className="max-w-5xl space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {isLoading ? "Loading…" : `${videos.length} videos on this page`}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {isLoading
            ? Array.from({ length: 6 }, (_, i) => `skeleton-video-${i}`).map(
                (key) => (
                  <Skeleton key={key} className="h-24 w-full rounded-xl" />
                ),
              )
            : videos.map((video, i) => (
                <VideoCard
                  key={video.id.toString()}
                  video={video}
                  index={i + 1}
                  onDelete={() => handleDelete(video)}
                />
              ))}
        </div>

        {!isLoading && videos.length === 0 && (
          <div
            data-ocid="admin.videos.empty_state"
            className="rounded-xl border border-border bg-card py-16 text-center"
          >
            <Film className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground">
              No videos uploaded yet
            </p>
          </div>
        )}

        <div className="flex items-center justify-between">
          <button
            type="button"
            data-ocid="admin.videos.pagination_prev"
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
            data-ocid="admin.videos.pagination_next"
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
