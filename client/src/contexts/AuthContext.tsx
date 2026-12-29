import React, { createContext, useContext, useEffect, useState } from "react";
import { apiRequest, getStoredToken, setStoredToken } from "@/services/apiClient";
import type { UserProfile } from "@/types";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
}

interface AuthResponsePayload {
  token: string;
  user: UserProfile;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (fullName: string, email: string, password: string) => Promise<{ error: string | null }>;
  requestPasswordReset: (
    email: string
  ) => Promise<{ error: string | null; devResetToken?: string }>;
  resetPassword: (token: string, newPassword: string) => Promise<{ error: string | null }>;
  refreshUser: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(getStoredToken()));

  const refreshUser = async () => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const res = await apiRequest<UserProfile>("/auth/me");
      setUser({
        id: res.data.id,
        fullName: res.data.fullName,
        email: res.data.email,
      });
    } catch {
      setStoredToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refreshUser();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const res = await apiRequest<AuthResponsePayload>("/auth/signin", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setStoredToken(res.data.token);
      setUser({
        id: res.data.user.id,
        fullName: res.data.user.fullName,
        email: res.data.user.email,
      });
      return { error: null };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : "Could not sign in. Please try again.",
      };
    }
  };

  const signUp = async (fullName: string, email: string, password: string) => {
    try {
      const res = await apiRequest<AuthResponsePayload>("/auth/signup", {
        method: "POST",
        body: JSON.stringify({ fullName, email, password }),
      });
      setStoredToken(res.data.token);
      setUser({
        id: res.data.user.id,
        fullName: res.data.user.fullName,
        email: res.data.user.email,
      });
      return { error: null };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : "Could not create account. Please try again.",
      };
    }
  };

  const requestPasswordReset = async (email: string) => {
    try {
      const res = await apiRequest<{ message: string; devResetToken?: string }>(
        "/auth/forgot-password",
        {
          method: "POST",
          body: JSON.stringify({ email }),
        }
      );
      return { error: null, devResetToken: res.data.devResetToken };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : "Could not request password reset.",
      };
    }
  };

  const resetPassword = async (token: string, newPassword: string) => {
    try {
      await apiRequest<{ updated: boolean }>("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password: newPassword }),
      });
      return { error: null };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : "Could not reset password.",
      };
    }
  };

  const signOut = async () => {
    setStoredToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signUp,
        requestPasswordReset,
        resetPassword,
        refreshUser,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
