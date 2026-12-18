"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CloseIcon, MenuIcon } from "./Icons";
import { RoleGuard } from "./ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import LanguageSelector from "./LanguageSelector";

const NAV_LINKS = [
  { href: "/fact-check", label: "Fact Check" },
  { href: "/comparison", label: "Comparison" },
  { href: "/scanner", label: "Scanner" },
  { href: "/investigations", label: "Investigations" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    setMobileOpen(false);
    await logout();
    setLoggingOut(false);
    router.replace("/login");
  };

  const showAuthed = mounted && !isLoading && isAuthenticated && Boolean(user);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "var(--civiq-ivory)",
        borderBottom: "1px solid var(--civiq-border)",
        color: "var(--civiq-charcoal)",
      }}
    >
      <div
        style={{
          maxWidth: 1160,
          margin: "0 auto",
          padding: "0 1.5rem",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
        }}
      >
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.55rem",
            fontWeight: 700,
            color: "#17181D",
            flexShrink: 0,
          }}
          aria-label="CIVIQ home"
        >
<<<<<<< Updated upstream
          <span
            aria-hidden="true"
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              backgroundColor: "#D7141E",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#FFFFFF" }} />
          </span>
          <span style={{ fontFamily: '"Poppins", "Inter", sans-serif', fontSize: "1.05rem", letterSpacing: "0.02em" }}>
            CIVIQ
          </span>
=======
          <img
            src="/images/civiq-logo.png"
            alt="CIVIQ — Understand India. Decide Better."
            style={{ height: 42, width: "auto", objectFit: "contain", display: "block" }}
          />
>>>>>>> Stashed changes
        </Link >

        <nav className="navbar-links" aria-label="Primary navigation" style={{ gap: "1.5rem" }}>
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  fontSize: "0.88rem",
                  fontWeight: active ? 700 : 500,
                  color: active ? "#D7141E" : "#5D6068",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
          <LanguageSelector compact id="navbar-lang-select" />
          {showAuthed ? (
            <>
              <span
                className="navbar-links"
                style={{
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "#17233B",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                <span>{user.fullName}</span>
                <RoleGuard allowedRoles={["ADMIN"]}>
                  <span
                    className="civiq-badge civiq-badge-gold"
                    style={{ fontSize: "0.68rem", padding: "0.12rem 0.45rem" }}
                  >
                    ADMIN
                  </span>
                </RoleGuard>
              </span>

              <Link
                href="/profile"
                style={{
                  fontSize: "0.84rem",
                  fontWeight: pathname === "/profile" ? 700 : 600,
                  color: pathname === "/profile" ? "#D7141E" : "#17181D",
                  padding: "0.4rem 0.65rem",
                  whiteSpace: "nowrap",
                }}
              >
                Profile
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "999px",
                  backgroundColor: "#D7141E",
                  color: "#FFFFFF",
                  fontSize: "0.83rem",
                  fontWeight: 600,
                  padding: "0.46rem 1.05rem",
                  border: "none",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  opacity: loggingOut ? 0.75 : 1,
                }}
              >
                {loggingOut ? "..." : "Logout"}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/register"
                className="navbar-links"
                style={{
                  fontSize: "0.84rem",
                  fontWeight: pathname === "/register" ? 700 : 600,
                  color: pathname === "/register" ? "#D7141E" : "#5D6068",
                  padding: "0.4rem 0.5rem",
                  whiteSpace: "nowrap",
                }}
              >
                Register
              </Link>
              <Link
                href="/login"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "999px",
                  backgroundColor: "#D7141E",
                  color: "#FFFFFF",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  padding: "0.5rem 1.15rem",
                  whiteSpace: "nowrap",
                }}
              >
                Login
              </Link>
            </>
          )}

          <button
            type="button"
            className="nav-hamburger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div >

    { mobileOpen && (
      <div
        style={{
          backgroundColor: "#FFFAF3",
          borderTop: "1px solid #EADFCF",
          padding: "0.85rem 1.5rem 1.15rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.45rem",
        }}
      >
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            style={{
              padding: "0.45rem 0.25rem",
              fontSize: "0.92rem",
              fontWeight: pathname === item.href ? 700 : 500,
              color: pathname === item.href ? "#D7141E" : "#17181D",
            }}
          >
            {item.label}
          </Link>
        ))}

        <div style={{ borderTop: "1px solid #EADFCF", marginTop: "0.45rem", paddingTop: "0.6rem", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          {showAuthed ? (
            <>
              <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#17233B", padding: "0.2rem 0.25rem" }}>
                Signed in as {user.fullName}
                <RoleGuard allowedRoles={["ADMIN"]}> ({user.role})</RoleGuard>
              </div>
              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                style={{ padding: "0.4rem 0.25rem", fontSize: "0.92rem", fontWeight: pathname === "/profile" ? 700 : 600, color: pathname === "/profile" ? "#D7141E" : "#17181D" }}
              >
                Profile
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="btn-primary btn-sm"
                style={{ alignSelf: "flex-start", marginTop: "0.2rem" }}
              >
                {loggingOut ? "Signing out..." : "Logout"}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                style={{ padding: "0.4rem 0.25rem", fontSize: "0.92rem", fontWeight: 600, color: "#17181D" }}
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                style={{ padding: "0.4rem 0.25rem", fontSize: "0.92rem", fontWeight: 600, color: "#D7141E" }}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    )
}
    </header >
  );
}
