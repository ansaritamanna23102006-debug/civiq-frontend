"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { CloseIcon, MenuIcon } from "./Icons";
import { RoleGuard } from "./ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

const NAV_LINKS = [
  { href: "/fact-check", label: "Fact checks" },
  { href: "/comparison", label: "Compare" },
  { href: "/scanner", label: "MP records" },
  { href: "/investigations", label: "Reports" },
];

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="Perspective Prism home">
      <Image src="/images/perspective-prism-mark.png" alt="" width={46} height={32} className="wordmark-mark" priority />
      <span className="wordmark-text" aria-hidden="true">
        Perspective <span>Prism</span>
      </span>
    </Link>
  );
}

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

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    setLoggingOut(true);
    setMobileOpen(false);
    await logout();
    setLoggingOut(false);
    router.replace("/login");
  };

  const showAuthed = mounted && !isLoading && isAuthenticated && Boolean(user);
  const isActive = (href) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header className="site-nav">
      <div className="site-wrap site-nav-row">
        <Wordmark />

        <nav className="site-nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-nav-actions">
          {showAuthed ? (
            <>
              <Link href="/profile" className="site-nav-account" aria-current={isActive("/profile") ? "page" : undefined}>
                {user.fullName}
                <RoleGuard allowedRoles={["ADMIN"]}> · admin</RoleGuard>
              </Link>
              <button type="button" onClick={handleLogout} disabled={loggingOut} className="site-btn site-btn-quiet">
                {loggingOut ? "Signing out…" : "Sign out"}
              </button>
            </>
          ) : (
            <Link href="/login" className="site-btn site-btn-ink site-nav-signin">
              Sign in
            </Link>
          )}

          <button
            type="button"
            className="site-nav-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="site-nav-menu"
          >
            {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="site-nav-menu" className="site-nav-menu" aria-label="Menu">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          {showAuthed ? (
            <>
              <Link href="/profile">Your profile</Link>
              <button type="button" onClick={handleLogout} disabled={loggingOut} className="site-btn site-btn-ink">
                {loggingOut ? "Signing out…" : "Sign out"}
              </button>
            </>
          ) : (
            <>
              <Link href="/register">Create an account</Link>
              <Link href="/login" className="site-btn site-btn-ink">
                Sign in
              </Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
