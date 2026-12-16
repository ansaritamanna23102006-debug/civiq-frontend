"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AwardIcon,
  BellIcon,
  BookOpenIcon,
  CloseIcon,
  CompassIcon,
  FileTextIcon,
  GlobeIcon,
  HelpCircleIcon,
  HistoryIcon,
  MapPinIcon,
  MenuIcon,
  NewspaperIcon,
  ParliamentIcon,
  ScalesIcon,
  SearchIcon,
  TrendUpIcon,
  UserIcon,
  WindIcon,
} from "./Icons";
import { RoleGuard } from "./ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import Footer from "./Footer";

const SIDEBAR_MODULES = [
  { href: "/dashboard", label: "Dashboard", match: ["/dashboard"], icon: TrendUpIcon },
  {
    href: "/constitution",
    label: "Constitution & Rights",
    match: ["/constitution", "/constitution-book"],
    icon: ScalesIcon,
  },
  { href: "/history", label: "Post-Independence History", match: ["/history"], icon: HistoryIcon },
  {
    href: "/map",
    label: "Interactive Map of India",
    match: ["/map", "/india-map"],
    icon: MapPinIcon,
  },
  {
    href: "/manifesto",
    label: "Party Manifestos",
    match: ["/manifesto", "/promises"],
    icon: FileTextIcon,
  },
  { href: "/ranking", label: "Rankings", match: ["/ranking", "/rankings"], icon: AwardIcon },
  { href: "/aqi", label: "AQI Monitor", match: ["/aqi"], icon: WindIcon },
  { href: "/comparison", label: "Compare Political Parties", match: ["/comparison"], icon: GlobeIcon },
  { href: "/politics", label: "Political Leaders", match: ["/politics", "/scanner"], icon: ParliamentIcon },
  { href: "/ruling-pm", label: "Current Ruling Party", match: ["/ruling-pm"], icon: BookOpenIcon },
  { href: "/faq", label: "FAQ", match: ["/faq", "/assistant"], icon: HelpCircleIcon },
];

const SIDEBAR_FEEDS = [
  { href: "/news", label: "News & Briefings", match: ["/news"], icon: NewspaperIcon },
  { href: "/explore", label: "Explore Indicators", match: ["/explore", "/indicators"], icon: CompassIcon },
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
  { prefix: "/news", section: "Briefings", title: "News & Current Affairs" },
  { prefix: "/explore", section: "Explorer", title: "Development Indicators" },
  { prefix: "/indicators", section: "Explorer", title: "Indicator Details" },
  { prefix: "/profile", section: "Account", title: "Citizen Profile" },
];

function isNavActive(pathname, prefixes) {
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function getBreadcrumb(pathname) {
  const matched = BREADCRUMB_MAP.find((b) => pathname === b.prefix || pathname.startsWith(`${b.prefix}/`));
  return matched || { section: "Platform", title: "CIVIQ Overview" };
}

function SidebarBody({ pathname, showAuthed, user, loggingOut, onLogout, onNavigate, onCloseDrawer }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Brand Lockup */}
      <div
        style={{
          padding: "1rem 1rem 0.9rem",
          borderBottom: "1px solid var(--civiq-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.5rem",
        }}
      >
        <Link
          href="/"
          onClick={onNavigate}
          style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}
        >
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
              boxShadow: "0 2px 6px rgba(168, 15, 25, 0.25)",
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
        </Link>

        {onCloseDrawer && (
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
        )}
      </div>

      {/* Navigation */}
      <nav className="civiq-sidebar-nav" aria-label="Platform sections">
        {SIDEBAR_MODULES.map((item) => {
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
                {item.label}
              </span>
            </Link>
          );
        })}

        <div
          style={{
            marginTop: "0.75rem",
            padding: "0.55rem 0.78rem 0.25rem",
            fontSize: "0.68rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--civiq-text-muted)",
            borderTop: "1px solid var(--civiq-border)",
          }}
        >
          Verified Feeds
        </div>

        {SIDEBAR_FEEDS.map((item) => {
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
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Citizen Account Card */}
      <div
        style={{
          padding: "0.85rem 0.9rem",
          borderTop: "1px solid var(--civiq-border)",
          background: "var(--civiq-cream)",
        }}
      >
        {showAuthed ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
            <Link
              href="/profile"
              onClick={onNavigate}
              style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "var(--civiq-red-soft)",
                  border: "1px solid #E3B5B0",
                  color: "var(--civiq-red)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "0.82rem",
                  flexShrink: 0,
                }}
              >
                {String(user.fullName || "C").charAt(0).toUpperCase()}
              </span>
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    color: "var(--civiq-charcoal)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {user.fullName}
                </div>
                <div style={{ fontSize: "0.7rem", color: "var(--civiq-text-muted)" }}>
                  Citizen Account
                </div>
              </div>
            </Link>
            <div style={{ display: "flex", gap: "0.45rem" }}>
              <Link href="/profile" onClick={onNavigate} className="btn-secondary btn-sm" style={{ flex: 1 }}>
                Profile
              </Link>
              <button
                type="button"
                onClick={onLogout}
                disabled={loggingOut}
                className="btn-primary btn-sm"
                style={{ flex: 1 }}
              >
                {loggingOut ? "..." : "Logout"}
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: "var(--civiq-gold-soft)",
                  color: "var(--civiq-gold)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <UserIcon size={15} />
              </span>
              <div>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--civiq-charcoal)" }}>
                  Citizen Account
                </div>
                <div style={{ fontSize: "0.68rem", color: "var(--civiq-text-muted)" }}>
                  <Link href="/login" onClick={onNavigate} style={{ color: "var(--civiq-red)", fontWeight: 700 }}>
                    Sign in
                  </Link>{" "}
                  or{" "}
                  <Link href="/register" onClick={onNavigate} style={{ fontWeight: 600 }}>
                    Register
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AppShell({ children }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [quickQuery, setQuickQuery] = useState("");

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

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const q = quickQuery.trim().toLowerCase();
    if (!q) return;
    if (q.includes("constitution") || q.includes("article")) router.push("/constitution-book");
    else if (q.includes("history") || q.includes("1947")) router.push("/history");
    else if (q.includes("map") || q.includes("state")) router.push("/map");
    else if (q.includes("manifesto") || q.includes("promise")) router.push("/manifesto");
    else if (q.includes("rank")) router.push("/ranking");
    else if (q.includes("aqi") || q.includes("air") || q.includes("pollution")) router.push("/aqi");
    else if (q.includes("party") || q.includes("compare")) router.push("/comparison");
    else if (q.includes("faq") || q.includes("question")) router.push("/faq");
    else if (q.includes("news")) router.push("/news");
    else router.push("/explore");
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

            <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "0.45rem", fontSize: "0.84rem", minWidth: 0 }}>
              <span style={{ color: "var(--civiq-text-muted)", fontWeight: 600, whiteSpace: "nowrap" }}>
                {breadcrumb.section}
              </span>
              <span aria-hidden="true" style={{ color: "var(--civiq-border)" }}>/</span>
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

          <form onSubmit={handleQuickSearch} className="civiq-topbar-search">
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "0.75rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--civiq-text-muted)",
                display: "inline-flex",
              }}
            >
              <SearchIcon size={15} />
            </span>
            <input
              type="search"
              className="civiq-input"
              aria-label="Global quick search"
              placeholder="Jump to module, topic, or explorer..."
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              style={{
                paddingLeft: "2.2rem",
                paddingTop: "0.42rem",
                paddingBottom: "0.42rem",
                fontSize: "0.84rem",
                background: "var(--civiq-ivory)",
              }}
            />
          </form>

          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexShrink: 0 }}>
            <Link
              href="/news"
              aria-label="Latest News & Briefings"
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                border: "1px solid var(--civiq-border)",
                background: "var(--civiq-ivory)",
                color: "var(--civiq-charcoal)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BellIcon size={16} />
            </Link>

            {showAuthed ? (
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span className="civiq-topbar-authed-name">
                  <span>{user.fullName}</span>
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <span className="civiq-badge civiq-badge-gold" style={{ fontSize: "0.68rem", padding: "0.1rem 0.42rem" }}>
                      ADMIN
                    </span>
                  </RoleGuard>
                </span>
                <Link href="/profile" className="btn-secondary btn-sm">
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="btn-primary btn-sm"
                >
                  {loggingOut ? "..." : "Logout"}
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                <Link href="/login" className="btn-secondary btn-sm">
                  Login
                </Link>
                <Link href="/register" className="btn-primary btn-sm">
                  Register
                </Link>
              </div>
            )}
          </div>
        </header>

        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
