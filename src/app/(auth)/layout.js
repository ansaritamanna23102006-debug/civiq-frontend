"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthSplitScene from "@/components/AuthSplitScene";

export default function AuthLayout({ children }) {
  const pathname = usePathname();

  if (pathname === "/login" || pathname === "/register") {
    return (
      <AuthSplitScene headingId={pathname === "/register" ? "signup-heading" : "login-heading"}>
        {children}
      </AuthSplitScene>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: "var(--civiq-cream)" }}>
      <Navbar />
      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "3rem 1.25rem" }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
