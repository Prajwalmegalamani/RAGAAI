"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/use-auth-store";
import { authService } from "@/services/auth-service";
import { ROUTES } from "@/constants/routes";

export function useLogin() {
  const router = useRouter();
  const { setUser, setAuthLoading, setAuthError } = useAuthStore();
  const [isPending, setIsPending] = useState(false);

  const login = async (email: string, password: string) => {
    setIsPending(true);
    setAuthError(null);
    setAuthLoading(true);
    try {
      const user = await authService.login(email, password);
      setUser(user);
      router.push(ROUTES.DASHBOARD);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Login failed. Please try again.";
      setAuthError(message);
    } finally {
      setIsPending(false);
    }
  };

  const loginWithGoogle = async () => {
    setIsPending(true);
    setAuthError(null);
    setAuthLoading(true);
    try {
      const user = await authService.loginWithGoogle();
      setUser(user);
      router.push(ROUTES.DASHBOARD);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Google sign-in failed. Please try again.";
      setAuthError(message);
    } finally {
      setIsPending(false);
    }
  };

  return { login, loginWithGoogle, isPending };
}
