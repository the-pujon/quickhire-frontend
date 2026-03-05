import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "@/lib/axiosBaseQuery";

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  priority: "LOW" | "NORMAL" | "HIGH" | "URGENT";
  relatedJobId?: string;
  relatedFollowUpId?: string;
  relatedEntityType?: string;
  relatedEntityId?: string;
  actionUrl?: string;
  read: boolean;
  readAt?: string;
  data?: any;
  createdAt: string;
  expiresAt?: string;
  job?: {
    id: string;
    company: string;
    role: string;
    companyLogo?: string;
  };
}

export interface NotificationResponse {
  data: Notification[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const notificationApi = createApi({
  reducerPath: "notificationApi",
  baseQuery: axiosBaseQuery,
  tagTypes: ["Notifications", "UnreadCount"],
  endpoints: (builder) => ({
    // Get all notifications
    getNotifications: builder.query<
      NotificationResponse,
      { page?: number; limit?: number; type?: string; read?: boolean }
    >({
      query: (params) => ({
        url: "/notifications",
        method: "GET",
        params,
      }),
      providesTags: ["Notifications"],
    }),

    // Get unread count
    getUnreadCount: builder.query<{ count: number }, void>({
      query: () => ({
        url: "/notifications/unread/count",
        method: "GET",
      }),
      providesTags: ["UnreadCount"],
    }),

    // Mark notification as read
    markAsRead: builder.mutation<Notification, string>({
      query: (id) => ({
        url: `/notifications/${id}`,
        method: "PATCH",
        data: { read: true },
      }),
      invalidatesTags: ["Notifications", "UnreadCount"],
    }),

    // Mark all as read
    markAllAsRead: builder.mutation<{ count: number }, void>({
      query: () => ({
        url: "/notifications/mark-all-read",
        method: "POST",
      }),
      invalidatesTags: ["Notifications", "UnreadCount"],
    }),

    // Delete notification
    deleteNotification: builder.mutation<Notification, string>({
      query: (id) => ({
        url: `/notifications/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Notifications", "UnreadCount"],
    }),

    // Clear all read notifications
    clearRead: builder.mutation<{ count: number }, void>({
      query: () => ({
        url: "/notifications/clear-read",
        method: "DELETE",
      }),
      invalidatesTags: ["Notifications", "UnreadCount"],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkAsReadMutation,
  useMarkAllAsReadMutation,
  useDeleteNotificationMutation,
  useClearReadMutation,
} = notificationApi;
