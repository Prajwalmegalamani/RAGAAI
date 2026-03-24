import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase";
import type { AuthUser } from "@/types/auth";

function mapFirebaseUser(user: User): AuthUser {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
  };
}

export const authService = {
  async login(email: string, password: string): Promise<AuthUser> {
    const result = await signInWithEmailAndPassword(getFirebaseAuth(), email, password);
    return mapFirebaseUser(result.user);
  },

  async loginWithGoogle(): Promise<AuthUser> {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(getFirebaseAuth(), provider);
    return mapFirebaseUser(result.user);
  },

  async logout(): Promise<void> {
    await signOut(getFirebaseAuth());
  },

  onAuthChanged(callback: (user: AuthUser | null) => void) {
    return onAuthStateChanged(getFirebaseAuth(), (user) => {
      callback(user ? mapFirebaseUser(user) : null);
    });
  },
};
