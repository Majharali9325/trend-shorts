import { Layout } from "@/components/Layout";
import {
  ProfileHeader,
  ProfileHeaderSkeleton,
} from "@/components/ProfileHeader";
import { VideoGrid } from "@/components/VideoGrid";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import {
  useCallerProfile,
  useUserFeed,
  useUserProfile,
} from "@/hooks/useBackend";
import type { UserId } from "@/types";
import { Principal } from "@icp-sdk/core/principal";
import { useParams, useRouter } from "@tanstack/react-router";
import { Heart, LogIn, ShieldAlert, Video } from "lucide-react";
import { useMemo } from "react";

export default function ProfilePage() {
  const router = useRouter();
  const params = useParams({ strict: false }) as { userId?: string };
  const isPublicView = !!params.userId;

  const { login, loginStatus, isAuthenticated } = useAuth();

  const callerProfileQuery = useCallerProfile();
  const callerProfile = callerProfileQuery.data;
  const isCallerLoading = callerProfileQuery.isLoading;

  const targetUserId = useMemo<UserId | undefined>(() => {
    if (isPublicView && params.userId) {
      try {
        return Principal.fromText(params.userId) as UserId;
      } catch {
        return undefined;
      }
    }
    return callerProfile?.id;
  }, [isPublicView, params.userId, callerProfile?.id]);

  const publicProfileQuery = useUserProfile(
    isPublicView ? targetUserId : undefined,
  );

  const profile = isPublicView ? publicProfileQuery.data : callerProfile;
  const isProfileLoading = isPublicView
    ? publicProfileQuery.isLoading
    : isCallerLoading;

  const isOwnProfile = !isPublicView;

  const userFeedQuery = useUserFeed(targetUserId);
  const videos = userFeedQuery.data?.items ?? [];

  if (!isAuthenticated && !isPublicView) {
    return (
      <Layout>
        <div
          className="flex flex-col items-center justify-center min-h-[70vh] gap-5 px-6 text-center"
          data-ocid="profile.auth_prompt"
        >
          <div className="w-20 h-20 rounded-3xl gradient-primary flex items-center justify-center neon-glow-pink">
            <LogIn className="w-9 h-9 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold gradient-text-primary mb-2">
              Sign In to View Profile
            </h2>
            <p className="text-muted-foreground text-sm">
              Create an account or sign in to see your profile, videos, and
              more.
            </p>
          </div>
          <Button
            type="button"
            onClick={() => login()}
            disabled={loginStatus === "logging-in"}
            className="gradient-primary border-0 text-white font-bold px-8 py-3 h-auto text-base neon-glow-pink"
            data-ocid="profile.login_button"
          >
            {loginStatus === "logging-in" ? "Signing in..." : "Sign In"}
          </Button>
        </div>
      </Layout>
    );
  }

  // For own profile: keep showing skeleton while profile is loading or being auto-created
  if (!isPublicView && (isProfileLoading || !profile)) {
    return (
      <Layout>
        <div className="animate-fade-in" data-ocid="profile.loading_state">
          <ProfileHeaderSkeleton />
          <div className="px-4 mt-4">
            <Skeleton className="h-10 w-full rounded-xl mb-4" />
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
                <Skeleton key={i} className="aspect-[9/16] rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // For other users' profiles: show loading skeleton
  if (isPublicView && isProfileLoading) {
    return (
      <Layout>
        <div className="animate-fade-in">
          <ProfileHeaderSkeleton />
          <div className="px-4 mt-4">
            <Skeleton className="h-10 w-full rounded-xl mb-4" />
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
                <Skeleton key={i} className="aspect-[9/16] rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Profile not found only applies to OTHER users
  if (!profile) {
    return (
      <Layout>
        <div
          className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-6"
          data-ocid="profile.error_state"
        >
          <ShieldAlert className="w-14 h-14 text-muted-foreground opacity-40" />
          <div>
            <h3 className="font-bold text-lg text-foreground/70">
              Profile Not Found
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              This user may not exist or their account is unavailable.
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            onClick={() => router.history.back()}
            data-ocid="profile.back_button"
          >
            Go Back
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="animate-fade-in" data-ocid="profile.page">
        <ProfileHeader
          profile={profile}
          isOwnProfile={isOwnProfile}
          isAuthenticated={isAuthenticated}
        />

        <div className="h-px bg-border/50 mx-4 my-2" />

        <Tabs defaultValue="videos" className="w-full">
          <TabsList
            className="w-full rounded-none bg-transparent border-b border-border/40 h-10 px-4 justify-start gap-0"
            data-ocid="profile.tab"
          >
            <TabsTrigger
              value="videos"
              className="flex-1 max-w-[120px] data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none bg-transparent pb-2 gap-1.5 text-sm font-medium transition-smooth"
              data-ocid="profile.videos_tab"
            >
              <Video className="w-4 h-4" />
              Videos
            </TabsTrigger>
            <TabsTrigger
              value="liked"
              className="flex-1 max-w-[120px] data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none bg-transparent pb-2 gap-1.5 text-sm font-medium transition-smooth"
              data-ocid="profile.liked_tab"
            >
              <Heart className="w-4 h-4" />
              Liked
            </TabsTrigger>
          </TabsList>

          <TabsContent value="videos" className="px-2 pt-3 pb-2">
            <VideoGrid videos={videos} isLoading={userFeedQuery.isLoading} />
          </TabsContent>

          <TabsContent value="liked" className="px-4 py-8">
            <div
              className="flex flex-col items-center justify-center gap-3 text-center py-10"
              data-ocid="profile.liked_empty_state"
            >
              <div className="w-14 h-14 rounded-2xl bg-muted/60 flex items-center justify-center">
                <Heart className="w-7 h-7 text-muted-foreground opacity-50" />
              </div>
              <div>
                <p className="font-semibold text-foreground/60">Liked Videos</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Coming soon — liked videos will appear here
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
