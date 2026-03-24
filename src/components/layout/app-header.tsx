"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { Menu, Bell, LogOut } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useUiStore } from "@/store/use-ui-store";
import { useAuthStore } from "@/store/use-auth-store";
import { authService } from "@/services/auth-service";
import { useNotificationsQuery } from "@/hooks/use-notifications";
import { ROUTES } from "@/constants/routes";
import { QUERY_KEYS } from "@/constants/query-keys";
import { markNotificationIdsRead } from "@/lib/notification-read-state";
import type { AppNotification } from "@/types/notification";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export function AppHeader() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { toggleSidebar } = useUiStore();
  const { user, logout } = useAuthStore();
  const { data: notifications, isPending, isError } = useNotificationsQuery();

  const unreadCount = notifications?.filter((n) => !n.read).length ?? 0;

  const markSingleRead = useCallback(
    (id: string) => {
      markNotificationIdsRead([id]);
      queryClient.setQueryData<AppNotification[]>(
        QUERY_KEYS.notifications,
        (prev) => prev?.map((n) => (n.id === id ? { ...n, read: true } : n)),
      );
    },
    [queryClient],
  );

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch {
      // Firebase logout failed, clear local state anyway
    }
    logout();
  };

  const initials = user?.displayName
    ? user.displayName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : (user?.email?.[0]?.toUpperCase() ?? "U");

  return (
    <header className="bg-background sticky top-0 z-30 flex h-16 items-center gap-4 border-b px-4 sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={toggleSidebar}
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="ml-auto flex items-center gap-3">
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "relative",
            )}
          >
            <Bell className="h-5 w-5 z-2" />
            {unreadCount > 0 && (
              <Badge
                variant="outline"
                className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full p-0 text-[8px] z-1"
              >
                {unreadCount}
              </Badge>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-80 max-w-[calc(100vw-2rem)]"
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex flex-col gap-0.5">
                <span>Notifications</span>
                {unreadCount > 0 && (
                  <span className="text-muted-foreground font-normal text-[11px] leading-tight">
                    {unreadCount} unread
                  </span>
                )}
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            {isPending && (
              <div className="text-muted-foreground px-2 py-3 text-center text-sm">
                Loading…
              </div>
            )}
            {isError && (
              <div className="text-destructive px-2 py-3 text-center text-sm">
                Could not load notifications.
              </div>
            )}
            {!isPending &&
              !isError &&
              notifications &&
              notifications.length === 0 && (
                <div className="text-muted-foreground px-2 py-3 text-center text-sm">
                  No notifications.
                </div>
              )}
            <div className="flex flex-col gap-2 max-h-[500px] overflow-y-auto">
              {!isPending &&
                !isError &&
                notifications?.map((n) => (
                  <DropdownMenuItem
                    key={n.id}
                    className={cn(
                      "h-auto cursor-pointer flex-col items-stretch gap-1.5 rounded-md py-3 px-3 whitespace-normal",
                      n.read && "opacity-60",
                    )}
                    onClick={() => {
                      if (!n.read) {
                        markSingleRead(n.id);
                      }
                      if (n.patientId) {
                        router.push(ROUTES.PATIENT_DETAILS(n.patientId));
                      }
                    }}
                  >
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="flex items-center gap-1.5">
                        {!n.read && (
                          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-primary" />
                        )}
                        <span
                          className={cn("text-sm", !n.read && "font-semibold")}
                        >
                          {n.title}
                        </span>
                      </span>
                    </span>
                    <span className="text-muted-foreground text-xs leading-snug">
                      {n.message}
                    </span>
                    <span className="text-muted-foreground/70 text-[11px]">
                      {n.time}
                    </span>
                  </DropdownMenuItem>
                ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        <ThemeToggle />

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-muted transition-colors">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs">{initials}</AvatarFallback>
            </Avatar>
            <span className="hidden text-sm sm:inline-block">
              {user?.displayName || user?.email || "User"}
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <div className="px-4 py-2.5">
              <p className="text-sm font-medium">
                {user?.displayName || "User"}
              </p>
              <p className="text-muted-foreground text-xs">{user?.email}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive cursor-pointer px-4"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
