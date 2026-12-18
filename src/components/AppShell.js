"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AwardIcon,
  BellIcon,
  BookOpenIcon,
  CloseIcon,
  FileTextIcon,
  GlobeIcon,
  HelpCircleIcon,
  HistoryIcon,
  MapPinIcon,
  MenuIcon,
  ParliamentIcon,
  ScalesIcon,
  TrendUpIcon,
  UserIcon,
  WindIcon,
} from "./Icons";
import { RoleGuard } from "./ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSelector from "./LanguageSelector";
import Footer from "./Footer";

const SIDEBAR_GROUPS = [
  {
    label: "Core Intelligence",
    items: [
      { href: "/dashboard", label: "Dashboard", match: ["/dashboard"], icon: TrendUpIcon },
      {
        href: "/map",
        label: "Interactive Map of India",
        match: ["/map", "/india-map"],
        icon: MapPinIcon,
      },
      { href: "/ranking", label: "Rankings", match: ["/ranking", "/rankings"], icon: AwardIcon },
    ],
  },
  {
    label: "Democracy & Governance",
    items: [
      {
        href: "/constitution",
        label: "Constitution & Rights",
        match: ["/constitution", "/constitution-book"],
        icon: ScalesIcon,
      },
      { href: "/politics", label: "Political Leaders", match: ["/politics", "/scanner"], icon: ParliamentIcon },
      { href: "/ruling-pm", label: "Current Ruling Party", match: ["/ruling-pm"], icon: BookOpenIcon },
      {
        href: "/manifesto",
        label: "Party Manifestos",
        match: ["/manifesto", "/promises"],
        icon: FileTextIcon,
      },
      { href: "/comparison", label: "Compare Political Parties", match: ["/comparison"], icon: GlobeIcon },
    ],
  },
  {
    label: "India & Public Life",
    items: [
      { href: "/history", label: "Post-Independence History", match: ["/history"], icon: HistoryIcon },
      { href: "/aqi", label: "AQI Monitor", match: ["/aqi"], icon: WindIcon },
      { href: "/faq", label: "FAQ", match: ["/faq", "/assistant"], icon: HelpCircleIcon },
    ],
  },
];

const BREADCRUMB_MAP = [
  { prefix: "/dashboard", section: "Dashboard", title: "National Civic Intelligence" },
  { prefix: "/constitution-book", section: "Constitution", title: "Interactive Reading View" },
  { prefix: "/constitution", section: "Constitution", title: "Overview & Rights" },
  { prefix: "/history", section: "History", title: "Modern India (1947–Present)" },
  { prefix: "/india-map", section: "State Explorer", title: "Interactive Map of India" },
  { prefix: "/map", section: "State Explorer", title: "Interactive Map of India" },
  { prefix: "/manifesto", section: "Elections", title: "Party Manifestos Explorer" },
  { prefix: "/promises", section: "Elections", title: "Promise Delivery Tracker" },
  { prefix: "/rankings", section: "Rankings", title: "India & Global Rankings" },
  { prefix: "/ranking", section: "Rankings", title: "India & Global Rankings" },
  { prefix: "/aqi", section: "Environment", title: "National Air Quality Index" },
  { prefix: "/comparison", section: "Politics", title: "Compare Political Parties & Leaders" },
  { prefix: "/politics", section: "Politics", title: "Parties & Parliament" },
  { prefix: "/ruling-pm", section: "Governance", title: "Current Union Government" },
  { prefix: "/faq", section: "Support & Help", title: "Frequently Asked Questions" },
  { prefix: "/profile", section: "Account", title: "Citizen Profile" },
];

function isNavActive(pathname, prefixes) {
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function getBreadcrumb(pathname) {
  const matched = BREADCRUMB_MAP.find((b) => pathname === b.prefix || pathname.startsWith(`${b.prefix}/`));
  return matched || { section: "Platform", title: "CIVIQ Overview" };
}

function getUserInitials(name) {
  const parts = String(name || "Citizen").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "C";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function SidebarBody({
  pathname,
  onNavigate,
  onCloseDrawer,
  showAuthed,
  user,
  loggingOut,
  onLogout,
  t,
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Brand Lockup */}
      <div
        style={{
          padding: "0.75rem 0.9rem",
          borderBottom: "1px solid var(--civiq-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.5rem",
          background: "#FFFFFF",
        }}
      >
        <Link
          href="/"
          onClick={onNavigate}
          aria-label="CIVIQ home"
          style={{ display: "flex", alignItems: "center", minWidth: 0, flex: 1 }}
        >
<<<<<<< Updated upstream
          <span
            aria-hidden="true"
            style={{
              width: 32,
              height: 32,
              borderRadius: "9px",
              background: "var(--civiq-red)",
              color: "var(--civiq-white)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: "0.9rem",
              boxShadow: "0 2px 6px rgba(215, 20, 30, 0.25)",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                border: "2.5px solid var(--civiq-gold)",
                background: "var(--civiq-white)",
              }}
            />
          </span>
          <div style={{ lineHeight: 1.1 }}>
            <div
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.12rem",
                fontWeight: 700,
                color: "var(--civiq-charcoal)",
                letterSpacing: "0.01em",
              }}
            >
              CIVIQ
            </div>
            <div style={{ fontSize: "0.66rem", fontWeight: 600, color: "var(--civiq-text-muted)" }}>
              Understand India. Decide Better.
            </div>
          </div>
=======
          <img
            src="/images/civiq-logo.png"
            alt="CIVIQ — Understand India. Decide Better."
            style={{ width: "100%", maxWidth: 210, height: "auto", maxHeight: 54, objectFit: "contain", objectPosition: "left center", display: "block" }}
          />
>>>>>>> Stashed changes
        </Link >

    { onCloseDrawer && (
      <button
        type="button"
        onClick={onCloseDrawer}
        aria-label="Close navigation menu"
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          border: "1px solid var(--civiq-border)",
          background: "var(--civiq-white)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        <CloseIcon size={16} />
      </button>
    )
}
      </div >

  {/* Navigation */ }
  < nav className = "civiq-sidebar-nav" aria - label="Platform sections" >
  {
    SIDEBAR_GROUPS.map((group) => (
      <div key={group.label} className="civiq-sidebar-group">
        <div className="civiq-sidebar-group-label">{group.label}</div>
        <div className="civiq-sidebar-group-items">
          {group.items.map((item) => {
            const active = isNavActive(pathname, item.match);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`civiq-sidebar-link ${active ? "active" : ""}`}
              >
                <span className="civiq-sidebar-icon" aria-hidden="true">
                  <Icon size={16} />
                </span>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {t(item.label)}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    ))
  }
      </nav >

  {/* Account Controls in Sidebar Footer */ }
  < div className = "civiq-sidebar-footer" data - testid="sidebar-account-footer" >
  {
    showAuthed?(
          <>
            <div className="civiq-sidebar-user-card">
              <div className="civiq-sidebar-avatar" aria-hidden="true">
                {getUserInitials(user?.fullName)}
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="civiq-sidebar-user-name">{user?.fullName}</div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                  <span style={{ fontSize: "0.69rem", color: "var(--civiq-text-muted)", fontWeight: 500 }}>
                    Citizen Account
                  </span>
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <span className="civiq-badge civiq-badge-gold" style={{ fontSize: "0.62rem", padding: "0.06rem 0.35rem" }}>
                      ADMIN
                    </span>
                  </RoleGuard>
                </div>
              </div>
            </div>

            <div className="civiq-sidebar-account-actions">
              <Link
                href="/profile"
                onClick={onNavigate}
                className={`btn-secondary btn-sm civiq-sidebar-profile-btn ${isNavActive(pathname, ["/profile"]) ? "active" : ""}`}
              >
                <UserIcon size={14} />
                <span>{t("Profile")}</span>
              </Link>
              <button
                type="button"
                onClick={onLogout}
                disabled={loggingOut}
                className="btn-primary btn-sm civiq-sidebar-logout-btn"
              >
                {loggingOut ? "..." : t("Logout")}
              </button>
            </div>
          </>
        ) : (
  <div className="civiq-sidebar-account-actions">
    <Link href="/login" onClick={onNavigate} className="btn-secondary btn-sm" style={{ flex: 1 }}>
      {t("Login")}
    </Link>
    <Link href="/register" onClick={onNavigate} className="btn-primary btn-sm" style={{ flex: 1 }}>
      {t("Register")}
    </Link>
  </div>
)}
      </div >
    </div >
  );
}

export default function AppShell({ children }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { t } = useLanguage();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    setLoggingOut(true);
    setDrawerOpen(false);
    await logout();
    setLoggingOut(false);
    router.replace("/login");
  };

  const showAuthed = mounted && !isLoading && isAuthenticated && Boolean(user);
  const breadcrumb = getBreadcrumb(pathname);

  return (
    <div className="civiq-shell">
      <aside className="civiq-sidebar" aria-label="Primary sidebar">
        <SidebarBody
          pathname={pathname}
          showAuthed={showAuthed}
          user={user}
          loggingOut={loggingOut}
          onLogout={handleLogout}
          t={t}
        />
      </aside>

      {drawerOpen && (
        <div
          className="civiq-drawer-backdrop"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="civiq-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <SidebarBody
              pathname={pathname}
              showAuthed={showAuthed}
              user={user}
              loggingOut={loggingOut}
              onLogout={handleLogout}
              onNavigate={() => setDrawerOpen(false)}
              onCloseDrawer={() => setDrawerOpen(false)}
              t={t}
            />
          </div>
        </div>
      )}

      <div className="civiq-shell-main">
        <header className="civiq-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", minWidth: 0 }}>
            <button
              type="button"
              className="civiq-mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
            >
              <MenuIcon size={18} />
            </button>

            <Link href="/" className="civiq-topbar-logo" aria-label="CIVIQ home">
              <img
                src="/images/civiq-logo.png"
                alt="CIVIQ — Understand India. Decide Better."
                style={{ height: 34, width: "auto", objectFit: "contain", display: "block" }}
              />
            </Link>

            <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "0.45rem", fontSize: "0.84rem", minWidth: 0 }}>
              <span style={{ color: "var(--civiq-text-muted)", fontWeight: 600, whiteSpace: "nowrap" }}>
                {breadcrumb.section}
              </span>
              <span aria-hidden="true" style={{ color: "var(--civiq-text-muted)" }}>&gt;</span>
              <span
                style={{
                  color: "var(--civiq-charcoal)",
                  fontWeight: 700,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {breadcrumb.title}
              </span>
            </nav>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", flexShrink: 0 }}>
            <LanguageSelector compact id="topbar-lang-select" />
            <Link
              href="/sources"
              className="civiq-topbar-pill"
              title="View official CIVIQ data sources & methodology"
            >
              <BellIcon size={15} />
              <span className="civiq-topbar-pill-text">{t("Verified Sources")}</span>
            </Link>
          </div>
        </header>

        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
