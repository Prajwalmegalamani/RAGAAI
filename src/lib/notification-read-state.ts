import type { AppNotification } from "@/types/notification";

const STORAGE_KEY = "patient-dashboard:notification-read-ids";

function readStoredIds(): Set<string> {
  if (typeof window === "undefined") {
    return new Set();
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return new Set();
    }
    const parsed = JSON.parse(raw) as unknown;
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function writeStoredIds(ids: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
}

/** Merge API data with IDs the user has marked read locally (mock has no PATCH). */
export function applyLocalReadState(
  notifications: AppNotification[]
): AppNotification[] {
  const local = readStoredIds();
  return notifications.map((n) =>
    n.read || local.has(n.id) ? { ...n, read: true } : n
  );
}

export function markNotificationIdsRead(ids: string[]): void {
  if (typeof window === "undefined" || ids.length === 0) {
    return;
  }
  const merged = readStoredIds();
  for (const id of ids) {
    merged.add(id);
  }
  writeStoredIds(merged);
}
