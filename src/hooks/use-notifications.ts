"use client";

import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { QUERY_KEYS } from "@/constants/query-keys";
import { api } from "@/lib/axios";
import {
  requestNotificationPermission,
  showBrowserNotification,
} from "@/lib/notifications";
import { applyLocalReadState } from "@/lib/notification-read-state";
import type { AppNotification } from "@/types/notification";

export function useNotificationsQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.notifications,
    queryFn: async (): Promise<AppNotification[]> => {
      const res = await api.get("/notifications");
      return applyLocalReadState(res.data.data);
    },
  });
}

export function useBrowserNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>(
    typeof window !== "undefined" && "Notification" in window
      ? Notification.permission
      : "denied",
  );

  const requestPermission = useCallback(async () => {
    const result = await requestNotificationPermission();
    setPermission(result);
    return result;
  }, []);

  const sendNotification = useCallback(
    (title: string, body: string) => {
      if (permission === "granted") {
        showBrowserNotification(title, body);
      }
    },
    [permission],
  );

  return { permission, requestPermission, sendNotification };
}
