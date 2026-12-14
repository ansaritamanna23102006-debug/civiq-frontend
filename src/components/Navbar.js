"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDownIcon,
  CiviqLogo,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "./Icons";
import SearchOverlay from "./SearchOverlay";

const POLITICS_LINKS = [
  { href: "/ruling-pm", label: "Current Government", desc: "PM, Cabinet & Parliament composition" },
  { href: "/politics", label: "Political Parties", desc: "National & regional party directory" },
  { href: "/comparison", label: "Politician Comparison", desc: "Side-by-side public record analysis" },
  { href: "/manifesto", label: "Manifestos", desc: "Searchable party policy library" },
  { href: "/promises", label: "Promises Tracker", desc: "Accountability & delivery status" },
];

const MORE_LINKS = [
  { href: "/map", label: "India Map", desc: "Interactive state-by-state intelligence" },
  { href: "/ranking", label: "Global Rankings", desc: "Where India stands worldwide" },
  { href: "/faq", label: "FAQ", desc: "Platform methodology & civic answers" },
  { href: "/assistant", label: "CIVIQ Assistant", desc: "Interactive civic Q&A experience" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(null); // "politics" | "more" | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    function handleShortcut(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleShortcut);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  const isPoliticsActive = ["/ruling-pm", "/politics", "/comparison", "/manifesto", "/promises"].includes(pathname);
  const isMoreActive = ["/map", "/india-map", "/ranking", "/rankings", "/faq", "/assistant"].includes(pathname);
  const isConstitutionActive = pathname === "/constitution" || pathname === "/constitution-book";

  return (
    <>
      <header className="civiq-navbar" ref={navRef}>
        {/* Top-left subtle tricolor ribbon decoration matching reference */}
        <div className="navbar-tricolor-corner" aria-hidden="true">
          <svg width="150" height="76" viewBox="0 0 150 76" fill="none">
            <path d="M-12 42L62 -10H90L-12 62V42Z" fill="#FF9933" fillOpacity="0.88" />
            <path d="M-12 58L82 -10H104L-12 72V58Z" fill="#FFFFFF" fillOpacity="0.92" />
            <path d="M-12 70L98 -10H114L-12 80V70Z" fill="#138808" fillOpacity="0.85" />
          </svg>
        </div>

        <div className="navbar-inner">
          <Link href="/" className="navbar-brand">
            <CiviqLogo size={40} />
            <div className="navbar-brand-text">
              <span className="navbar-brand-name">CIVIQ</span>
              <span className="navbar-brand-tagline">Understand India. Decide Better.</span>
            </div>
          </Link>

          <nav className="navbar-links" aria-label="Main navigation">
            <Link href="/" className={`nav-link-item ${pathname === "/" ? "active" : ""}`}>
              Home
            </Link>
            <Link href="/dashboard" className={`nav-link-item ${pathname === "/dashboard" ? "active" : ""}`}>
              Dashboard
            </Link>
            <Link href="/constitution" className={`nav-link-item ${isConstitutionActive ? "active" : ""}`}>
              Constitution
            </Link>
            <Link href="/history" className={`nav-link-item ${pathname === "/history" ? "active" : ""}`}>
              History
            </Link>

            {/* Politics Dropdown */}
            <div className="nav-dropdown-wrap">
              <button
                type="button"
                className={`nav-link-item ${isPoliticsActive ? "active" : ""}`}
                onClick={() => setOpenMenu((prev) => (prev === "politics" ? null : "politics"))}
                aria-expanded={openMenu === "politics"}
              >
                <span>Politics</span>
                <ChevronDownIcon size={14} />
              </button>
              {openMenu === "politics" && (
                <div className="nav-dropdown-menu" role="menu">
                  {POLITICS_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`nav-dropdown-link ${pathname === item.href ? "active" : ""}`}
                    >
                      <strong>{item.label}</strong>
                      <span>{item.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* More Dropdown */}
            <div className="nav-dropdown-wrap">
              <button
                type="button"
                className={`nav-link-item ${isMoreActive ? "active" : ""}`}
                onClick={() => setOpenMenu((prev) => (prev === "more" ? null : "more"))}
                aria-expanded={openMenu === "more"}
              >
                <span>More</span>
                <ChevronDownIcon size={14} />
              </button>
              {openMenu === "more" && (
                <div className="nav-dropdown-menu" role="menu">
                  {MORE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`nav-dropdown-link ${pathname === item.href ? "active" : ""}`}
                    >
                      <strong>{item.label}</strong>
                      <span>{item.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="navbar-actions">
            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search CIVIQ (Ctrl+K)"
              title="Search CIVIQ (Ctrl+K)"
            >
              <SearchIcon size={17} />
            </button>

            <Link href="/login" className="nav-login-btn">
              <UserIcon size={15} />
              <span>Login</span>
            </Link>

            <button
              type="button"
              className="nav-hamburger"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className={`mobile-drawer ${mobileOpen ? "open" : ""}`}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
            {[
              { href: "/", label: "Home" },
              { href: "/dashboard", label: "Dashboard" },
              { href: "/constitution", label: "Constitution" },
              { href: "/constitution-book", label: "Constitution Book" },
              { href: "/history", label: "History (1947–2026)" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  padding: "0.6rem 0.75rem",
                  borderRadius: "8px",
                  fontWeight: pathname === item.href ? 800 : 600,
                  color: pathname === item.href ? "var(--civiq-red)" : "var(--civiq-navy)",
                  background: pathname === item.href ? "var(--civiq-red-soft)" : "transparent",
                }}
              >
                {item.label}
              </Link>
            ))}

            <div style={{ marginTop: "0.6rem", padding: "0.4rem 0.75rem", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--civiq-text-muted)" }}>
              Politics & Accountability
            </div>
            {POLITICS_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  padding: "0.55rem 0.75rem",
                  borderRadius: "8px",
                  fontWeight: pathname === item.href ? 800 : 600,
                  color: pathname === item.href ? "var(--civiq-red)" : "var(--civiq-text)",
                  background: pathname === item.href ? "var(--civiq-red-soft)" : "transparent",
                }}
              >
                {item.label}
              </Link>
            ))}

            <div style={{ marginTop: "0.6rem", padding: "0.4rem 0.75rem", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--civiq-text-muted)" }}>
              Explore More
            </div>
            {MORE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  padding: "0.55rem 0.75rem",
                  borderRadius: "8px",
                  fontWeight: pathname === item.href ? 800 : 600,
                  color: pathname === item.href ? "var(--civiq-red)" : "var(--civiq-text)",
                  background: pathname === item.href ? "var(--civiq-red-soft)" : "transparent",
                }}
              >
                {item.label}
              </Link>
            ))}

            <div style={{ marginTop: "0.9rem", paddingTop: "0.9rem", borderTop: "1px solid var(--civiq-border)", display: "flex", gap: "0.75rem" }}>
              <Link href="/login" className="btn-primary" style={{ flex: 1 }}>
                Login
              </Link>
              <Link href="/signup" className="btn-secondary" style={{ flex: 1 }}>
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </header>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
