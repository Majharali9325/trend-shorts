import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { VideoId, VideoView } from "@/types";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CommentPanel } from "./CommentPanel";
import { VideoActionBar } from "./VideoActionBar";

interface VideoCardProps {
  video: VideoView;
  index: number;
  isActive: boolean;
}

export function VideoCard({ video, index, isActive }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const [commentOpen, setCommentOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const controlsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const videoId = video.id as VideoId;
  // Treat empty strings and temporary blob: URLs as unavailable —
  // old test uploads may have stale blob: URLs that no longer resolve.
  const rawSrc = video.videoUrl || "";
  const hasValidSrc = rawSrc.length > 0 && !rawSrc.startsWith("blob:");
  const videoSrc = hasValidSrc ? rawSrc : "";

  // Autoplay/pause based on active state
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isActive) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
      setCommentOpen(false);
    }
  }, [isActive]);

  function handleTap() {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
    // Show controls briefly
    setShowControls(true);
    if (controlsTimerRef.current) clearTimeout(controlsTimerRef.current);
    controlsTimerRef.current = setTimeout(() => setShowControls(false), 2000);
  }

  function handleMuteToggle(e: React.MouseEvent) {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  }

  const creatorName = video.creatorId.toString().slice(0, 8);
  const creatorUsername = `@${video.creatorId.toString().slice(0, 10)}`;
  const avatarUrl = "";
  const description =
    video.description || video.title || "Check out this video!";
  const hashtags: string[] = [];

  return (
    <div
      data-ocid={`feed.video_card.${index + 1}`}
      className="relative w-full h-full flex-shrink-0 bg-black overflow-hidden snap-start snap-always"
      style={{ height: "100svh" }}
    >
      {/* Video element */}
      {hasValidSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          loop
          muted={isMuted}
          playsInline
          autoPlay
          preload="auto"
          onCanPlay={() => setIsLoaded(true)}
          onError={() => setIsLoaded(true)}
          onClick={handleTap}
          onKeyDown={(e) => e.key === "Enter" && handleTap()}
          className="absolute inset-0 w-full h-full object-cover cursor-pointer"
        >
          <track kind="captions" />
        </video>
      )}

      {/* Loading skeleton */}
      {!isLoaded && hasValidSrc && (
        <div className="absolute inset-0 bg-card animate-pulse flex items-center justify-center">
          <div className="w-16 h-16 rounded-full gradient-primary opacity-40 animate-ping" />
        </div>
      )}

      {/* No-source / stale-blob placeholder */}
      {!hasValidSrc && (
        <div className="absolute inset-0 bg-card flex flex-col items-center justify-center gap-3">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center opacity-60">
            <Play className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-sm text-center px-6">
            {rawSrc.startsWith("blob:")
              ? "Video URL expired — re-upload to watch"
              : "Video unavailable"}
          </p>
        </div>
      )}

      {/* Gradient overlays */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top fade for status bar */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent" />
        {/* Bottom info overlay */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      </div>

      {/* Play/Pause overlay */}
      <div
        className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="w-16 h-16 rounded-full glass flex items-center justify-center">
          {isPlaying ? (
            <Pause className="w-8 h-8 text-white" />
          ) : (
            <Play className="w-8 h-8 text-white ml-1" />
          )}
        </div>
      </div>

      {/* Mute toggle */}
      <button
        type="button"
        onClick={handleMuteToggle}
        aria-label={isMuted ? "Unmute" : "Mute"}
        data-ocid="video.mute_button"
        className="absolute top-14 right-4 z-20 w-9 h-9 rounded-full glass flex items-center justify-center transition-smooth hover:scale-110 active:scale-95"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-white/80" />
        ) : (
          <Volume2 className="w-4 h-4 text-white/80" />
        )}
      </button>

      {/* Right action bar */}
      <div className="absolute right-3 bottom-28 z-20 flex flex-col items-center">
        <VideoActionBar
          video={video}
          onCommentOpen={() => setCommentOpen(true)}
        />
      </div>

      {/* Creator info — bottom left */}
      <div className="absolute bottom-20 left-4 right-20 z-20 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Avatar className="w-10 h-10 ring-2 ring-white/30 shrink-0">
            <AvatarImage src={avatarUrl} />
            <AvatarFallback className="gradient-primary text-white text-sm font-semibold">
              {creatorName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-white font-semibold text-sm truncate font-display">
              {creatorName}
            </p>
            <p className="text-white/60 text-xs truncate">{creatorUsername}</p>
          </div>
        </div>
        <p className="text-white/90 text-sm line-clamp-2 font-body">
          {description}
        </p>
        {hashtags.length > 0 && (
          <p className="text-accent text-sm font-semibold truncate">
            {hashtags.map((h) => `#${h}`).join(" ")}
          </p>
        )}
      </div>

      {/* Comment Panel */}
      <CommentPanel
        videoId={videoId}
        open={commentOpen}
        onClose={() => setCommentOpen(false)}
      />
    </div>
  );
}
