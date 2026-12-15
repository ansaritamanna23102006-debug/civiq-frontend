"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon } from "./Icons";

const NAV_LINKS = [
  { href: "/explore", label: "Explore" },
  { href: "/fact-check", label: "Fact Check" },
  { href: "/comparison", label: "Comparison" },
  { href: "/scanner", label: "Scanner" },
  { href: "/investigations", label: "Investigations" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "#FFFAF3",
        borderBottom: "1px solid #EADFCF",
        color: "#17181D",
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
          <span
            aria-hidden="true"
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              backgroundColor: "#C8102E",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#FFFFFF" }} />
          </span>
          <span style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: "1.05rem", letterSpacing: "0.02em" }}>
            CIVIQ
          </span>
        </Link>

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
                  color: active ? "#C8102E" : "#5D6068",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
          <Link
            href="/login"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "999px",
              backgroundColor: "#C8102E",
              color: "#FFFFFF",
              fontSize: "0.85rem",
              fontWeight: 600,
              padding: "0.5rem 1.15rem",
              whiteSpace: "nowrap",
            }}
          >
            Login
          </Link>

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
      </div>

      {mobileOpen && (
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
                color: pathname === item.href ? "#C8102E" : "#17181D",
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
