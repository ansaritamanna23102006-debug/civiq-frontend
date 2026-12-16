"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { setUnauthorizedHandler } from "@/lib/apiClient";
import {
  clearAuthSession,
  getAccessToken,
  getStoredUser,
  setAccessToken,
  setStoredUser,
} from "@/lib/authStorage";
import {
  changeMyPassword,
  fetchAuthSessionUser,
  fetchMyProfile,
  loginAccount,
  logoutAccount,
  registerAccount,
  updateMyProfile,
} from "@/services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading"); // "loading" | "authenticated" | "unauthenticated"
  const rememberRef = useRef(true);
  const restoringRef = useRef(false);
  const redirectOverrideRef = useRef(null);

  const consumeRedirectOverride = useCallback(() => {
    const val = redirectOverrideRef.current;
    redirectOverrideRef.current = null;
    return val;
  }, []);

  const clearSessionState = useCallback(() => {
    clearAuthSession();
    setUser(null);
    setStatus("unauthenticated");
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearSessionState();
    });
    return () => setUnauthorizedHandler(null);
  }, [clearSessionState]);

  const restoreSession = useCallback(async () => {
    const token = getAccessToken();
    if (!token) {
      clearAuthSession();
      setUser(null);
      setStatus("unauthenticated");
      return null;
    }

    if (restoringRef.current) return null;
    restoringRef.current = true;
    try {
      const data = await fetchAuthSessionUser();
      const restoredUser = data?.user || null;
      if (!restoredUser) {
        clearSessionState();
        return null;
      }
      const hasLocal = typeof window !== "undefined" && Boolean(window.localStorage.getItem("civiq_access_token"));
      rememberRef.current = hasLocal;
      setStoredUser(restoredUser, { remember: hasLocal });
      setUser(restoredUser);
      setStatus("authenticated");
      return restoredUser;
    } catch {
      clearSessionState();
      return null;
    } finally {
      restoringRef.current = false;
    }
  }, [clearSessionState]);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const login = useCallback(async ({ email, password, remember = true }) => {
    const result = await loginAccount({ email, password });
    const accessToken = result?.accessToken;
    const authUser = result?.user;

    if (!accessToken || !authUser) {
      throw new Error("Invalid authentication response from server.");
    }

    rememberRef.current = Boolean(remember);
    redirectOverrideRef.current = null;
    setAccessToken(accessToken, { remember: Boolean(remember) });
    setStoredUser(authUser, { remember: Boolean(remember) });
    setUser(authUser);
    setStatus("authenticated");
    return result;
  }, []);

  const register = useCallback(async ({ fullName, email, password, confirmPassword }) => {
    return registerAccount({ fullName, email, password, confirmPassword });
  }, []);

  const logout = useCallback(async () => {
    const token = getAccessToken();
    try {
      if (token) {
        await logoutAccount();
      }
    } catch {
      // Clear local session even if backend token was already expired or revoked.
    } finally {
      redirectOverrideRef.current = "/login";
      clearSessionState();
    }
  }, [clearSessionState]);

  const refreshProfile = useCallback(async () => {
    const data = await fetchMyProfile();
    const freshUser = data?.user || null;
    if (freshUser) {
      const hasLocal =
        typeof window !== "undefined"
          ? Boolean(window.localStorage.getItem("civiq_access_token"))
          : rememberRef.current;
      setStoredUser(freshUser, { remember: hasLocal });
      setUser(freshUser);
      setStatus("authenticated");
    }
    return freshUser;
  }, []);

  const updateProfile = useCallback(async ({ fullName }) => {
    const data = await updateMyProfile({ fullName });
    const updatedUser = data?.user || getStoredUser();
    if (updatedUser) {
      const hasLocal =
        typeof window !== "undefined"
          ? Boolean(window.localStorage.getItem("civiq_access_token"))
          : rememberRef.current;
      setStoredUser(updatedUser, { remember: hasLocal });
      setUser(updatedUser);
    }
    return updatedUser;
  }, []);

  const changePassword = useCallback(
    async ({ currentPassword, newPassword, confirmNewPassword }) => {
      const result = await changeMyPassword({
        currentPassword,
        newPassword,
        confirmNewPassword,
      });
      // Backend revokes the current token upon password change; force fresh login.
      redirectOverrideRef.current = "/login?passwordChanged=1";
      clearSessionState();
      return result;
    },
    [clearSessionState]
  );

  const value = useMemo(
    () => ({
      user,
      status,
      isLoading: status === "loading",
      isAuthenticated: status === "authenticated" && Boolean(user),
      isAdmin: status === "authenticated" && user?.role === "ADMIN",
      login,
      register,
      logout,
      restoreSession,
      refreshProfile,
      updateProfile,
      changePassword,
      clearSession: clearSessionState,
      consumeRedirectOverride,
    }),
    [
      user,
      status,
      login,
      register,
      logout,
      restoreSession,
      refreshProfile,
      updateProfile,
      changePassword,
      clearSessionState,
      consumeRedirectOverride,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}
