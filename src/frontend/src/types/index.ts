import type { Principal } from "@icp-sdk/core/principal";
import type {
  AdminDashboardStats,
  Announcement,
  AnnouncementId,
  CommentId,
  CommentView,
  CreateVideoArgs,
  ExternalBlob,
  NotificationId,
  NotificationType,
  NotificationView,
  Page,
  Page_1,
  Page_2,
  Page_3,
  Page_4,
  Page_5,
  ReportId,
  ReportView,
  Timestamp,
  UserId,
  UserProfileView,
  UserWarningView,
  Variant_resolved_open_dismissed,
  Variant_video_user,
  VideoId,
  VideoView,
  WarningId,
} from "../backend";
import { UserRole } from "../backend";

export type {
  AdminDashboardStats,
  Announcement,
  AnnouncementId,
  VideoView,
  UserProfileView,
  CommentView,
  NotificationView,
  NotificationType,
  VideoId,
  UserId,
  CommentId,
  NotificationId,
  ReportId,
  ReportView,
  Timestamp,
  CreateVideoArgs,
  ExternalBlob,
  Page,
  Page_1,
  Page_2,
  Page_3,
  Page_4,
  Page_5,
  UserWarningView,
  Variant_video_user,
  Variant_resolved_open_dismissed,
  WarningId,
};

export { UserRole };

export type { Principal };

export interface VideoFeedItem extends VideoView {
  creator?: UserProfileView;
  isLiked?: boolean;
}

export interface NavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  activeIcon?: React.ComponentType<{ className?: string }>;
}

export type ThemeMode = "dark" | "light" | "system";
