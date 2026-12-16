"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

// Lazy-load the dashboard sidebar shell only when an authenticated session is active
const AppShell = dynamic(() => import("@/components/AppShell"), { ssr: false });

// Minimal landing-linked pages allowed without logging in
const PUBLIC_MAIN_PATHS = [
  "/explore",
  "/fact-check",
  "/comparison",
  "/scanner",
  "/investigations",
  "/about",
  "/faq",
  "/sources",
];

function isPublicMainRoute(pathname) {
  return PUBLIC_MAIN_PATHS.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export default function MainLayout({ children }) {
  const pathname = usePathname() || "/";
  const { user, isAuthenticated, isLoading } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const showDashboardShell = mounted && !isLoading && isAuthenticated && Boolean(user);

  if (showDashboardShell) {
    return <AppShell>{children}</AppShell>;
  }

  const content = isPublicMainRoute(pathname) ? (
    children
  ) : (
    <ProtectedRoute>{children}</ProtectedRoute>
  );

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <main style={{ flex: 1 }}>{content}</main>
      <Footer />
    </div>
  );
}
