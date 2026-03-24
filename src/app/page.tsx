"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/use-auth-store";
import { ROUTES } from "@/constants/routes";

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated, isAuthLoading } = useAuthStore();

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      router.replace(isAuthenticated ? ROUTES.DASHBOARD : ROUTES.LOGIN);
    }
  }, [isAuthenticated, isAuthLoading, router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="border-primary h-8 w-8 animate-spin rounded-full border-4 border-t-transparent" />
    </div>
  );
}
