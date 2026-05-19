import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Timestamp = bigint;
export interface AdminDashboardStats {
    openReports: bigint;
    totalReports: bigint;
    totalVideos: bigint;
    totalUsers: bigint;
}
export interface VideoView {
    id: VideoId;
    title: string;
    duration: bigint;
    likeCount: bigint;
    createdAt: Timestamp;
    creatorId: UserId;
    description: string;
    videoBlob: ExternalBlob;
    thumbnailBlob?: ExternalBlob;
    shareCount: bigint;
    commentCount: bigint;
    videoUrl: string;
}
export interface Page_1 {
    nextOffset?: bigint;
    items: Array<CommentView>;
}
export interface NotificationView {
    id: NotificationId;
    notifType: NotificationType;
    createdAt: Timestamp;
    isRead: boolean;
    actorId: UserId;
    recipientId: UserId;
}
export type ReportId = bigint;
export interface Page_3 {
    nextOffset?: bigint;
    items: Array<NotificationView>;
}
export interface Page {
    nextOffset?: bigint;
    items: Array<UserProfileView>;
}
export type VideoId = bigint;
export interface Announcement {
    id: AnnouncementId;
    title: string;
    createdAt: Timestamp;
    sentBy: UserId;
    message: string;
}
export interface CreateVideoArgs {
    title: string;
    duration: bigint;
    description: string;
    videoBlob: ExternalBlob;
    thumbnailBlob?: ExternalBlob;
    videoUrl: string;
}
export type WarningId = bigint;
export interface Page_5 {
    nextOffset?: bigint;
    items: Array<ReportView>;
}
export type CommentId = bigint;
export interface Page_2 {
    nextOffset?: bigint;
    items: Array<VideoView>;
}
export interface ReportView {
    id: ReportId;
    status: Variant_resolved_open_dismissed;
    createdAt: Timestamp;
    adminNote: string;
    reporterId: UserId;
    targetType: Variant_video_user;
    targetId: string;
    reason: string;
}
export interface CommentView {
    id: CommentId;
    authorId: UserId;
    createdAt: Timestamp;
    text: string;
    videoId: VideoId;
}
export interface UserWarningView {
    id: WarningId;
    userId: UserId;
    isRead: boolean;
    message: string;
    issuedAt: Timestamp;
}
export type UserId = Principal;
export type NotificationType = {
    __kind__: "like";
    like: {
        videoId: VideoId;
    };
} | {
    __kind__: "comment";
    comment: {
        commentId: CommentId;
        videoId: VideoId;
    };
} | {
    __kind__: "follow";
    follow: null;
};
export type NotificationId = bigint;
export interface UserProfileView {
    id: UserId;
    bio: string;
    username: string;
    displayName: string;
    avatarBlob?: ExternalBlob;
    joinedAt: Timestamp;
    isBanned: boolean;
    followerCount: bigint;
    followingCount: bigint;
}
export type AnnouncementId = bigint;
export interface Page_4 {
    nextOffset?: bigint;
    items: Array<Announcement>;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_resolved_open_dismissed {
    resolved = "resolved",
    open = "open",
    dismissed = "dismissed"
}
export enum Variant_video_user {
    video = "video",
    user = "user"
}
export interface backendInterface {
    addComment(videoId: VideoId, text: string): Promise<CommentId>;
    adminBanUser(userId: UserId): Promise<void>;
    adminDeleteUser(userId: UserId): Promise<void>;
    adminDeleteVideo(videoId: VideoId): Promise<void>;
    adminDemoteUser(userId: UserId): Promise<void>;
    adminDismissReport(reportId: ReportId, adminNote: string): Promise<void>;
    adminListReports(offset: bigint, limit: bigint): Promise<Page_5>;
    adminListUsers(offset: bigint, limit: bigint): Promise<Page>;
    adminListVideos(offset: bigint, limit: bigint): Promise<Page_2>;
    adminPromoteUser(userId: UserId): Promise<void>;
    adminResolveReport(reportId: ReportId, adminNote: string): Promise<void>;
    adminSendAnnouncement(title: string, message: string): Promise<Announcement>;
    adminSendWarning(userId: UserId, message: string): Promise<UserWarningView>;
    adminUnbanUser(userId: UserId): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteMyVideo(videoId: VideoId): Promise<void>;
    ensureProfile(): Promise<void>;
    fileReport(targetType: Variant_video_user, targetId: string, reason: string): Promise<ReportView>;
    followUser(targetId: UserId): Promise<void>;
    getAnnouncements(offset: bigint, limit: bigint): Promise<Page_4>;
    getCallerUserProfile(): Promise<UserProfileView | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDashboardStats(): Promise<AdminDashboardStats>;
    getFollowers(userId: UserId, offset: bigint, limit: bigint): Promise<Page>;
    getFollowing(userId: UserId, offset: bigint, limit: bigint): Promise<Page>;
    getHomeFeed(offset: bigint, limit: bigint): Promise<Page_2>;
    getMyNotifications(offset: bigint, limit: bigint): Promise<Page_3>;
    getUnreadNotificationCount(): Promise<bigint>;
    getUserFeed(userId: UserId, offset: bigint, limit: bigint): Promise<Page_2>;
    getUserProfile(userId: UserId): Promise<UserProfileView | null>;
    getUserWarnings(): Promise<Array<UserWarningView>>;
    getVideo(videoId: VideoId): Promise<VideoView | null>;
    getVideoComments(videoId: VideoId, offset: bigint, limit: bigint): Promise<Page_1>;
    isCallerAdmin(): Promise<boolean>;
    isFollowing(targetId: UserId): Promise<boolean>;
    isLiked(videoId: VideoId): Promise<boolean>;
    markAllNotificationsRead(): Promise<void>;
    markNotificationRead(notifId: NotificationId): Promise<void>;
    markWarningRead(warningId: WarningId): Promise<void>;
    saveCallerAvatar(blob: ExternalBlob): Promise<void>;
    saveCallerUserProfile(displayName: string, username: string, bio: string): Promise<void>;
    searchUsers(searchTerm: string, offset: bigint, limit: bigint): Promise<Page>;
    shareVideo(videoId: VideoId): Promise<void>;
    toggleLike(videoId: VideoId): Promise<boolean>;
    unfollowUser(targetId: UserId): Promise<void>;
    uploadVideo(args: CreateVideoArgs): Promise<VideoId>;
}
