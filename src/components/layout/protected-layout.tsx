"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/use-auth-store";
import { authService } from "@/services/auth-service";
import { registerServiceWorker } from "@/lib/sw-registration";
import { ROUTES } from "@/constants/routes";
import { AppShell } from "./app-shell";

export function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, isAuthLoading, setUser } = useAuthStore();

  useEffect(() => {
    registerServiceWorker();
  }, []);

  useEffect(() => {
    const unsubscribe = authService.onAuthChanged((user) => {
      setUser(user);
      if (!user) {
        router.push(ROUTES.LOGIN);
      }
    });
    return unsubscribe;
  }, [setUser, router]);

  if (isAuthLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="border-primary h-8 w-8 animate-spin rounded-full border-4 border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <AppShell>{children}</AppShell>;
}
