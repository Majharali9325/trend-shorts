import { Layout } from "@/components/Layout";
import { VideoCard } from "@/components/VideoCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useHomeFeed } from "@/hooks/useBackend";
import type { VideoId, VideoView } from "@/types";
import { useCallback, useEffect, useRef, useState } from "react";

const SEED_CREATOR_IDS = Array(5).fill(
  "aaaaa-aa" as unknown as VideoView["creatorId"],
);

const SAMPLE_VIDEO_URLS = [
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
];

const SEED_VIDEOS: VideoView[] = [
  {
    id: 1n as VideoId,
    title: "Neon transition pack is 🔥",
    description: "Testing the new neon transition pack!",
    creatorId: SEED_CREATOR_IDS[0],
    likeCount: 145200n,
    commentCount: 12800n,
    shareCount: 4300n,
    createdAt: BigInt(Date.now() - 10800000) * 1_000_000n,
    duration: 45n,
    videoBlob: {} as VideoView["videoBlob"],
    videoUrl: SAMPLE_VIDEO_URLS[0],
  },
  {
    id: 2n as VideoId,
    title: "Golden hour vibes only ✨",
    description: "Caught this golden hour from my rooftop, no filter needed.",
    creatorId: SEED_CREATOR_IDS[1],
    likeCount: 89400n,
    commentCount: 5600n,
    shareCount: 2100n,
    createdAt: BigInt(Date.now() - 21600000) * 1_000_000n,
    duration: 30n,
    videoBlob: {} as VideoView["videoBlob"],
    videoUrl: SAMPLE_VIDEO_URLS[1],
  },
  {
    id: 3n as VideoId,
    title: "Teaching my cat to high five 😂",
    description:
      "Day 7 and we finally got it! She gets a treat every time now.",
    creatorId: SEED_CREATOR_IDS[2],
    likeCount: 312000n,
    commentCount: 28900n,
    shareCount: 15400n,
    createdAt: BigInt(Date.now() - 43200000) * 1_000_000n,
    duration: 22n,
    videoBlob: {} as VideoView["videoBlob"],
    videoUrl: SAMPLE_VIDEO_URLS[2],
  },
  {
    id: 4n as VideoId,
    title: "NYC street food hunt 🍕",
    description:
      "Found the best hidden pizza spot in Brooklyn. You need to go.",
    creatorId: SEED_CREATOR_IDS[3],
    likeCount: 67200n,
    commentCount: 4100n,
    shareCount: 1900n,
    createdAt: BigInt(Date.now() - 86400000) * 1_000_000n,
    duration: 58n,
    videoBlob: {} as VideoView["videoBlob"],
    videoUrl: SAMPLE_VIDEO_URLS[3],
  },
  {
    id: 5n as VideoId,
    title: "Drift practice session 🚗💨",
    description:
      "Finally nailed the hairpin at the track. 6 months of practice!",
    creatorId: SEED_CREATOR_IDS[4],
    likeCount: 201000n,
    commentCount: 9800n,
    shareCount: 7200n,
    createdAt: BigInt(Date.now() - 172800000) * 1_000_000n,
    duration: 60n,
    videoBlob: {} as VideoView["videoBlob"],
    videoUrl: SAMPLE_VIDEO_URLS[4],
  },
];

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [offset, setOffset] = useState(0n);

  const { data: feedPage, isLoading } = useHomeFeed(offset);
  const backendVideos = feedPage?.items ?? [];

  // Merge seed + backend, dedup by id.
  // Backend videos with stale blob: URLs (old test uploads) are kept in the list
  // but VideoCard will show a placeholder for them — we don't drop them so the
  // feed remains navigable.
  const allVideos = useCallback(() => {
    if (backendVideos.length === 0) return SEED_VIDEOS;
    const ids = new Set(backendVideos.map((v) => v.id.toString()));
    // Real uploads go first; seed videos fill any remaining slots (deduped by id)
    const filteredSeeds = SEED_VIDEOS.filter((v) => !ids.has(v.id.toString()));
    return [...backendVideos, ...filteredSeeds];
  }, [backendVideos])();

  // IntersectionObserver for autoplay
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-observe when video list changes
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const children = Array.from(container.children) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = children.indexOf(entry.target as HTMLElement);
            if (idx !== -1) setActiveIndex(idx);
          }
        }
      },
      { threshold: 0.6, root: container },
    );

    for (const child of children) {
      observer.observe(child);
    }
    return () => observer.disconnect();
  }, [allVideos]);

  // Load more when near end
  useEffect(() => {
    if (activeIndex >= allVideos.length - 2 && feedPage?.nextOffset) {
      setOffset(feedPage.nextOffset[0] ?? offset);
    }
  }, [activeIndex, allVideos.length, feedPage, offset]);

  return (
    <Layout fullscreen>
      <div
        data-ocid="home.page"
        ref={containerRef}
        className="relative w-full overflow-y-scroll"
        style={{
          height: "100svh",
          scrollSnapType: "y mandatory",
          overscrollBehavior: "contain",
        }}
      >
        {isLoading && backendVideos.length === 0 ? (
          <FeedSkeleton />
        ) : (
          allVideos.map((video, i) => (
            <VideoCard
              key={video.id.toString()}
              video={video}
              index={i}
              isActive={i === activeIndex}
            />
          ))
        )}
      </div>
    </Layout>
  );
}

function FeedSkeleton() {
  return (
    <div
      data-ocid="home.loading_state"
      className="w-full flex flex-col"
      style={{ height: "100svh" }}
    >
      <Skeleton className="w-full h-full bg-muted/30" />
    </div>
  );
}
