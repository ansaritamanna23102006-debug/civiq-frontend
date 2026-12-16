"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";

// Lazy-load the dashboard sidebar shell only when an authenticated session is active
const AppShell = dynamic(() => import("@/components/AppShell"), { ssr: false });

export default function MainLayout({ children }) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Show the dashboard sidebar shell only for authenticated sessions
  const showDashboardShell = mounted && !isLoading && isAuthenticated && Boolean(user);

  if (showDashboardShell) {
    return <AppShell>{children}</AppShell>;
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}
