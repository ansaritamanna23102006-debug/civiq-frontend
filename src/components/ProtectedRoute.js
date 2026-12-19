"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ErrorState, LoadingState } from "@/components/DataStates";

export function RoleGuard({ allowedRoles = [], children, fallback = null }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated || !user?.role) return fallback;
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) return fallback;
  return children;
}

export default function ProtectedRoute({
  children,
  requiredRoles = [],
  redirectTo = "/login",
}) {
  const { isLoading, isAuthenticated, user, consumeRedirectOverride } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isLoading || isAuthenticated) return;
    const override = consumeRedirectOverride?.();
    if (override) {
      router.replace(override);
      return;
    }
    const queryStr = typeof window !== "undefined" ? window.location.search : "";
    const fullTarget = `${pathname || "/"}${queryStr || ""}`;
    if (pathname === redirectTo) return;
    const targetUrl = `${redirectTo}?next=${encodeURIComponent(fullTarget)}`;
    router.replace(targetUrl);
  }, [isLoading, isAuthenticated, pathname, redirectTo, router, consumeRedirectOverride]);

  if (isLoading) {
    return (
      <div className="civiq-container" style={{ padding: "3rem 1.5rem", maxWidth: 640 }}>
        <LoadingState
          title="Restoring your Perspective Prism session..."
          message="Verifying your authentication status with the server."
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="civiq-container" style={{ padding: "3rem 1.5rem", maxWidth: 640 }}>
        <LoadingState
          title="Redirecting to Sign In..."
          message="Authentication is required to view this page."
        />
      </div>
    );
  }

  if (requiredRoles.length > 0 && !requiredRoles.includes(user?.role)) {
    return (
      <div className="civiq-container" style={{ padding: "3rem 1.5rem", maxWidth: 640 }}>
        <ErrorState
          status={403}
          title="Access Restricted"
          message="Your account does not have permission to view this section."
        />
      </div>
    );
  }

  return children;
}
