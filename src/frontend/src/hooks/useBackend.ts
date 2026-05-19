import {
  type AdminDashboardStats,
  type Announcement,
  AnnouncementId,
  type Page_4,
  type Page_5,
  type ReportId,
  type UserWarningView,
  type Variant_video_user,
  type WarningId,
  createActor,
} from "@/backend";
import type {
  CreateVideoArgs,
  NotificationId,
  UserId,
  UserProfileView,
  VideoId,
  VideoView,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const PAGE_SIZE = 10n;

export function useActor_() {
  return useActor(createActor);
}

export function useHomeFeed(offset = 0n) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["homeFeed", offset.toString()],
    queryFn: async () => {
      if (!actor) return { items: [], nextOffset: undefined };
      return actor.getHomeFeed(offset, PAGE_SIZE);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUserFeed(userId: UserId | undefined, offset = 0n) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["userFeed", userId?.toString(), offset.toString()],
    queryFn: async () => {
      if (!actor || !userId) return { items: [], nextOffset: undefined };
      return actor.getUserFeed(userId, offset, PAGE_SIZE);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useVideo(videoId: VideoId | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["video", videoId?.toString()],
    queryFn: async () => {
      if (!actor || videoId === undefined) return null;
      return actor.getVideo(videoId);
    },
    enabled: !!actor && !isFetching && videoId !== undefined,
  });
}

export function useUserProfile(userId: UserId | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["userProfile", userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getUserProfile(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useCallerProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["callerProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSearchUsers(searchTerm: string, offset = 0n) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["searchUsers", searchTerm, offset.toString()],
    queryFn: async () => {
      if (!actor || !searchTerm.trim())
        return { items: [], nextOffset: undefined };
      return actor.searchUsers(searchTerm, offset, PAGE_SIZE);
    },
    enabled: !!actor && !isFetching && searchTerm.trim().length > 0,
  });
}

export function useNotifications(offset = 0n) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["notifications", offset.toString()],
    queryFn: async () => {
      if (!actor) return { items: [], nextOffset: undefined };
      return actor.getMyNotifications(offset, PAGE_SIZE);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUnreadNotificationCount() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["unreadNotifCount"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getUnreadNotificationCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
  });
}

export function useVideoComments(videoId: VideoId | undefined, offset = 0n) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["videoComments", videoId?.toString(), offset.toString()],
    queryFn: async () => {
      if (!actor || videoId === undefined)
        return { items: [], nextOffset: undefined };
      return actor.getVideoComments(videoId, offset, PAGE_SIZE);
    },
    enabled: !!actor && !isFetching && videoId !== undefined,
  });
}

export function useIsLiked(videoId: VideoId | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["isLiked", videoId?.toString()],
    queryFn: async () => {
      if (!actor || videoId === undefined) return false;
      return actor.isLiked(videoId);
    },
    enabled: !!actor && !isFetching && videoId !== undefined,
  });
}

export function useIsFollowing(targetId: UserId | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["isFollowing", targetId?.toString()],
    queryFn: async () => {
      if (!actor || !targetId) return false;
      return actor.isFollowing(targetId);
    },
    enabled: !!actor && !isFetching && !!targetId,
  });
}

export function useCallerRole() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["callerRole"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useToggleLike() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (videoId: VideoId) => {
      if (!actor) throw new Error("Not connected");
      return actor.toggleLike(videoId);
    },
    onSuccess: (_, videoId) => {
      queryClient.invalidateQueries({
        queryKey: ["isLiked", videoId.toString()],
      });
      queryClient.invalidateQueries({
        queryKey: ["video", videoId.toString()],
      });
      queryClient.invalidateQueries({ queryKey: ["homeFeed"] });
    },
  });
}

export function useAddComment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      videoId,
      text,
    }: { videoId: VideoId; text: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addComment(videoId, text);
    },
    onSuccess: (_, { videoId }) => {
      queryClient.invalidateQueries({
        queryKey: ["videoComments", videoId.toString()],
      });
    },
  });
}

export function useFollowUser() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (targetId: UserId) => {
      if (!actor) throw new Error("Not connected");
      return actor.followUser(targetId);
    },
    onSuccess: (_, targetId) => {
      queryClient.invalidateQueries({
        queryKey: ["isFollowing", targetId.toString()],
      });
      queryClient.invalidateQueries({
        queryKey: ["userProfile", targetId.toString()],
      });
    },
  });
}

export function useUnfollowUser() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (targetId: UserId) => {
      if (!actor) throw new Error("Not connected");
      return actor.unfollowUser(targetId);
    },
    onSuccess: (_, targetId) => {
      queryClient.invalidateQueries({
        queryKey: ["isFollowing", targetId.toString()],
      });
      queryClient.invalidateQueries({
        queryKey: ["userProfile", targetId.toString()],
      });
    },
  });
}

export function useUploadVideo() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (args: CreateVideoArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.uploadVideo(args);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["homeFeed"] });
      queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}

export function useEnsureProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.ensureProfile();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}

export function useSaveProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      displayName,
      username,
      bio,
    }: {
      displayName: string;
      username: string;
      bio: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.saveCallerUserProfile(displayName, username, bio);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}

export function useMarkNotificationsRead() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (notifId?: NotificationId) => {
      if (!actor) throw new Error("Not connected");
      if (notifId !== undefined) {
        return actor.markNotificationRead(notifId);
      }
      return actor.markAllNotificationsRead();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["unreadNotifCount"] });
    },
  });
}

export function useShareVideo() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (videoId: VideoId) => {
      if (!actor) throw new Error("Not connected");
      return actor.shareVideo(videoId);
    },
    onSuccess: (_, videoId) => {
      queryClient.invalidateQueries({
        queryKey: ["video", videoId.toString()],
      });
    },
  });
}

export function useFollowers(userId: UserId | undefined, offset = 0n) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["followers", userId?.toString(), offset.toString()],
    queryFn: async () => {
      if (!actor || !userId) return { items: [], nextOffset: undefined };
      return actor.getFollowers(userId, offset, PAGE_SIZE);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useFollowing(userId: UserId | undefined, offset = 0n) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["following", userId?.toString(), offset.toString()],
    queryFn: async () => {
      if (!actor || !userId) return { items: [], nextOffset: undefined };
      return actor.getFollowing(userId, offset, PAGE_SIZE);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

// ─── Admin Hooks ─────────────────────────────────────────────────────────────

export function useAdminDashboardStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AdminDashboardStats>({
    queryKey: ["adminDashboardStats"],
    queryFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.getDashboardStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminListUsers(offset = 0n, limit = PAGE_SIZE) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<{ items: UserProfileView[]; nextOffset?: bigint }>({
    queryKey: ["adminListUsers", offset.toString(), limit.toString()],
    queryFn: async () => {
      if (!actor) return { items: [] };
      return actor.adminListUsers(offset, limit);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminListVideos(offset = 0n, limit = PAGE_SIZE) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<{ items: VideoView[]; nextOffset?: bigint }>({
    queryKey: ["adminListVideos", offset.toString(), limit.toString()],
    queryFn: async () => {
      if (!actor) return { items: [] };
      return actor.adminListVideos(offset, limit);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminListReports(offset = 0n, limit = PAGE_SIZE) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Page_5>({
    queryKey: ["adminListReports", offset.toString(), limit.toString()],
    queryFn: async () => {
      if (!actor) return { items: [] };
      return actor.adminListReports(offset, limit);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminResolveReport() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      reportId,
      adminNote,
    }: { reportId: ReportId; adminNote: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminResolveReport(reportId, adminNote);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["adminListReports"] }),
  });
}

export function useAdminDismissReport() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      reportId,
      adminNote,
    }: { reportId: ReportId; adminNote: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminDismissReport(reportId, adminNote);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["adminListReports"] }),
  });
}

export function useAdminSendWarning() {
  const { actor } = useActor(createActor);
  return useMutation<
    UserWarningView,
    Error,
    { userId: UserId; message: string }
  >({
    mutationFn: async ({ userId, message }) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminSendWarning(userId, message);
    },
  });
}

export function useAdminSendAnnouncement() {
  const { actor } = useActor(createActor);
  return useMutation<Announcement, Error, { title: string; message: string }>({
    mutationFn: async ({ title, message }) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminSendAnnouncement(title, message);
    },
  });
}

export function useAdminDeleteUser() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId: UserId) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminDeleteUser(userId);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["adminListUsers"] }),
  });
}

export function useAdminDeleteVideo() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (videoId: VideoId) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminDeleteVideo(videoId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminListVideos"] });
      queryClient.invalidateQueries({ queryKey: ["homeFeed"] });
    },
  });
}

export function useAdminBanUser() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId: UserId) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminBanUser(userId);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["adminListUsers"] }),
  });
}

export function useAdminUnbanUser() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId: UserId) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminUnbanUser(userId);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["adminListUsers"] }),
  });
}

export function useFileReport() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      targetType,
      targetId,
      reason,
    }: {
      targetType: Variant_video_user;
      targetId: string;
      reason: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.fileReport(targetType, targetId, reason);
    },
  });
}

export function useGetUserWarnings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserWarningView[]>({
    queryKey: ["userWarnings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUserWarnings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMarkWarningRead() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (warningId: WarningId) => {
      if (!actor) throw new Error("Not connected");
      return actor.markWarningRead(warningId);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["userWarnings"] }),
  });
}

export function useGetAnnouncements(offset = 0n) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Page_4>({
    queryKey: ["announcements", offset.toString()],
    queryFn: async () => {
      if (!actor) return { items: [] };
      return actor.getAnnouncements(offset, PAGE_SIZE);
    },
    enabled: !!actor && !isFetching,
  });
}
