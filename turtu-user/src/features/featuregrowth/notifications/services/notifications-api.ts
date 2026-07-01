import { baseApi } from '@/services/api';
import type {
  Notification,
  NotificationPreferences,
  ListNotificationsArgs,
  ListNotificationsResponse,
} from '../types';
import { notificationsDb } from './notifications-mock-db';

/**
 * BACKEND API CONNECTION GUIDE:
 * 
 * When your backend endpoints are ready, simply comment out the `queryFn` implementations 
 * below and replace them with standard HTTP `query` structures calling your backend URL.
 * 
 * Example drop-in HTTP replacements for endpoints:
 * 
 * - listNotifications:
 *     query: (args) => ({
 *       url: '/notifications',
 *       params: { category: args?.category, page: args?.page }
 *     })
 * 
 * - getUnreadCount:
 *     query: () => '/notifications/unread-count'
 * 
 * - markAllRead:
 *     query: (category) => ({
 *       url: '/notifications/mark-all-read',
 *       method: 'POST',
 *       body: { category }
 *     })
 * 
 * - undoMarkAllRead:
 *     query: () => ({
 *       url: '/notifications/undo-mark-all-read',
 *       method: 'POST'
 *     })
 * 
 * - markAsRead:
 *     query: (id) => ({
 *       url: `/notifications/read/${id}`,
 *       method: 'POST'
 *     })
 * 
 * - rateNotification:
 *     query: ({ id, rating }) => ({
 *       url: `/notifications/rate/${id}`,
 *       method: 'POST',
 *       body: { rating }
 *     })
 * 
 * - redeemNotification:
 *     query: (id) => ({
 *       url: `/notifications/redeem/${id}`,
 *       method: 'POST'
 *     })
 * 
 * - dismissNotification:
 *     query: (id) => ({
 *       url: `/notifications/dismiss/${id}`,
 *       method: 'POST'
 *     })
 * 
 * - restoreNotification:
 *     query: (id) => ({
 *       url: `/notifications/restore/${id}`,
 *       method: 'POST'
 *     })
 * 
 * - getPreferences:
 *     query: () => '/notifications/preferences'
 * 
 * - updatePreferences:
 *     query: (prefs) => ({
 *       url: '/notifications/preferences',
 *       method: 'PUT',
 *       body: prefs
 *     })
 */

let isFirstLoad = true;

export const notificationsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listNotifications: build.query<
      ListNotificationsResponse,
      ListNotificationsArgs | void
    >({
      queryFn: async (args) => {
        const category = args?.category;
        const page = args?.page ?? 1;

        // Simulate network delay to check the shimmer loading state (> 1.5 seconds)
        // Only add the 1.6 seconds delay for the very first page 1 load to verify shimmer
        let delay = 150;
        if (isFirstLoad && page === 1) {
          isFirstLoad = false;
          delay = 1600;
        } else if (page === 2) {
          delay = 400;
        }
        await new Promise((resolve) => setTimeout(resolve, delay));

        const result = notificationsDb.getNotifications(category, page);
        return { data: result };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.items.map((n) => ({
                type: 'Notifications' as const,
                id: n.id,
              })),
              { type: 'Notifications', id: 'LIST' },
            ]
          : [{ type: 'Notifications', id: 'LIST' }],
    }),

    getUnreadCount: build.query<
      { count: number; categoryCounts: Record<string, number> },
      void
    >({
      queryFn: async () => {
        const count = notificationsDb.getUnreadCount();
        const categoryCounts = notificationsDb.getCategoryUnreadCounts();
        return { data: { count, categoryCounts } };
      },
      providesTags: [{ type: 'Notifications', id: 'UNREAD_COUNT' }],
    }),

    markAllRead: build.mutation<any, string | void>({
      queryFn: async (category) => {
        notificationsDb.markAllRead(category || undefined);
        return { data: null };
      },
      invalidatesTags: [{ type: 'Notifications', id: 'LIST' }, { type: 'Notifications', id: 'UNREAD_COUNT' }],
    }),

    undoMarkAllRead: build.mutation<any, void>({
      queryFn: async () => {
        notificationsDb.undoMarkAllRead();
        return { data: null };
      },
      invalidatesTags: [{ type: 'Notifications', id: 'LIST' }, { type: 'Notifications', id: 'UNREAD_COUNT' }],
    }),

    markAsRead: build.mutation<any, string>({
      queryFn: async (id) => {
        notificationsDb.markAsRead(id);
        return { data: null };
      },
      invalidatesTags: (result, error, id) => [
        { type: 'Notifications', id },
        { type: 'Notifications', id: 'UNREAD_COUNT' },
      ],
    }),

    rateNotification: build.mutation<any, { id: string; rating: number }>({
      queryFn: async ({ id, rating }) => {
        notificationsDb.rateNotification(id, rating);
        return { data: null };
      },
      invalidatesTags: [{ type: 'Notifications', id: 'LIST' }, { type: 'Notifications', id: 'UNREAD_COUNT' }],
    }),

    redeemNotification: build.mutation<any, string>({
      queryFn: async (id) => {
        notificationsDb.redeemNotification(id);
        return { data: null };
      },
      invalidatesTags: [{ type: 'Notifications', id: 'LIST' }, { type: 'Notifications', id: 'UNREAD_COUNT' }],
    }),

    dismissNotification: build.mutation<any, string>({
      queryFn: async (id) => {
        notificationsDb.dismissNotification(id);
        return { data: null };
      },
      invalidatesTags: [{ type: 'Notifications', id: 'LIST' }, { type: 'Notifications', id: 'UNREAD_COUNT' }],
    }),

    restoreNotification: build.mutation<any, string>({
      queryFn: async (id) => {
        notificationsDb.restoreNotification(id);
        return { data: null };
      },
      invalidatesTags: [{ type: 'Notifications', id: 'LIST' }, { type: 'Notifications', id: 'UNREAD_COUNT' }],
    }),

    getPreferences: build.query<NotificationPreferences, void>({
      queryFn: async () => {
        const prefs = notificationsDb.getPreferences();
        return { data: prefs };
      },
      providesTags: [{ type: 'Notifications', id: 'PREFERENCES' }],
    }),

    updatePreferences: build.mutation<any, NotificationPreferences>({
      queryFn: async (prefs) => {
        notificationsDb.updatePreferences(prefs);
        return { data: null };
      },
      invalidatesTags: [{ type: 'Notifications', id: 'PREFERENCES' }],
    }),
  }),
  overrideExisting: true,
});

export const {
  useListNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkAllReadMutation,
  useUndoMarkAllReadMutation,
  useMarkAsReadMutation,
  useRateNotificationMutation,
  useRedeemNotificationMutation,
  useDismissNotificationMutation,
  useRestoreNotificationMutation,
  useGetPreferencesQuery,
  useUpdatePreferencesMutation,
} = notificationsApi;
