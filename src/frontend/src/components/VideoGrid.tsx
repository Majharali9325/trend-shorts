import { Skeleton } from "@/components/ui/skeleton";
import type { VideoView } from "@/types";
import { useRouter } from "@tanstack/react-router";
import { Play, Video } from "lucide-react";

interface VideoGridProps {
  videos: VideoView[];
  isLoading?: boolean;
}

function formatDuration(seconds: bigint): string {
  const s = Number(seconds);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, "0")}`;
}

function VideoThumbnail({ video, index }: { video: VideoView; index: number }) {
  const router = useRouter();
  const thumbnailUrl = video.thumbnailBlob?.getDirectURL();

  const handleClick = () => {
    router.navigate({ to: "/", search: { videoId: video.id.toString() } });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="relative aspect-[9/16] rounded-xl overflow-hidden bg-muted group transition-smooth hover:scale-[1.02] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      data-ocid={`video-grid.item.${index + 1}`}
      aria-label={video.title}
    >
      {thumbnailUrl ? (
        <img
          src={thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full gradient-primary opacity-40 flex items-center justify-center">
          <Video className="w-8 h-8 text-white opacity-70" />
        </div>
      )}

      {/* Play overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-smooth flex items-center justify-center">
        <div className="w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth scale-75 group-hover:scale-100">
          <Play className="w-4 h-4 text-white fill-white ml-0.5" />
        </div>
      </div>

      {/* Duration badge */}
      <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-black/70 backdrop-blur-sm">
        <span className="text-white text-[10px] font-medium">
          {formatDuration(video.duration)}
        </span>
      </div>

      {/* Like count */}
      <div className="absolute bottom-1.5 left-1.5 flex items-center gap-1">
        <span className="text-white text-[10px] font-medium drop-shadow">
          ❤ {Number(video.likeCount).toLocaleString()}
        </span>
      </div>
    </button>
  );
}

function VideoGridSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-1">
      {Array.from({ length: 6 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
        <Skeleton key={i} className="aspect-[9/16] rounded-xl" />
      ))}
    </div>
  );
}

export function VideoGrid({ videos, isLoading }: VideoGridProps) {
  if (isLoading) return <VideoGridSkeleton />;

  if (!videos.length) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-3"
        data-ocid="video-grid.empty_state"
      >
        <div className="w-16 h-16 rounded-2xl gradient-primary opacity-30 flex items-center justify-center">
          <Video className="w-8 h-8 text-white" />
        </div>
        <div className="text-center">
          <p className="font-semibold text-foreground/60">No videos yet</p>
          <p className="text-sm mt-1">Videos you upload will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-1" data-ocid="video-grid.list">
      {videos.map((video, i) => (
        <VideoThumbnail key={video.id.toString()} video={video} index={i} />
      ))}
    </div>
  );
}
