import { create } from "zustand";
import type { AuthUser } from "@/types/auth";

type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  authError: string | null;
  setUser: (user: AuthUser | null) => void;
  setAuthLoading: (value: boolean) => void;
  setAuthError: (message: string | null) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isAuthLoading: true,
  authError: null,
  setUser: (user) =>
    set({ user, isAuthenticated: !!user, isAuthLoading: false, authError: null }),
  setAuthLoading: (isAuthLoading) => set({ isAuthLoading }),
  setAuthError: (authError) => set({ authError, isAuthLoading: false }),
  logout: () =>
    set({ user: null, isAuthenticated: false, isAuthLoading: false, authError: null }),
}));
