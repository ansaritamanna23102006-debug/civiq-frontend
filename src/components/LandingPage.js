"use client";

import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import LanguageSelector from "./LanguageSelector";
import "./landing.css";

const CATEGORIES = [
  { title: "Politics", desc: "Elections and leaders", href: "/politics", protected: true },
  { title: "Economy", desc: "Growth and prices", href: "/dashboard", protected: true },
  { title: "Governance", desc: "Laws and delivery", href: "/constitution", protected: true },
  { title: "Infrastructure", desc: "Public works", href: "/map", protected: true },
  { title: "Demographics", desc: "People and states", href: "/dashboard", protected: true },
  { title: "Air quality", desc: "City and AQI", href: "/aqi", protected: true },
];

const CORE_PAGES = [
  {
    title: "Verify claims. Stop misinformation.",
    desc: "Browse sample verdicts with primary-source citations.",
    cta: "Open Fact Check",
    href: "/fact-check",
  },
  {
    title: "Compare leaders side by side.",
    desc: "Inspect education, declared assets, and records in one format.",
    cta: "Open Comparison",
    href: "/comparison",
  },
  {
    title: "Search any public figure.",
    desc: "Check biography, legal records, and official disclosures.",
    cta: "Open Scanner",
    href: "/scanner",
  },
  {
    title: "In-depth investigations.",
    desc: "Read concise public-data reports on key civic issues.",
    cta: "Open Investigations",
    href: "/investigations",
  },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  const resolveCategoryHref = (cat) =>
    cat.protected && !isAuthenticated ? `/login?next=${encodeURIComponent(cat.href)}` : cat.href;

  return (
    <div className="civiq-landing">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <main id="main-content">
        {/* 1 & 2. HERO WITH INTEGRATED LIGHT NAVBAR */}
        <section id="top" className="l-hero" aria-labelledby="hero-heading">
          <Image
            src="/images/civiq-parliament-hero.jpg"
            alt=""
            fill
            quality={75}
            priority
            sizes="100vw"
            className="l-hero-bg"
          />

          <header className="l-header">
            <div className="landing-container l-nav-inner">
              <Link href="/" className="l-brand" aria-label="CIVIQ home" style={{ background: "#FFFFFF", padding: "0.32rem 0.72rem", borderRadius: 10, boxShadow: "0 2px 10px rgba(0,0,0,0.08)" }}>
                <img
                  src="/images/civiq-logo.png"
                  alt="CIVIQ — Understand India. Decide Better."
                  style={{ height: 42, width: "auto", objectFit: "contain", display: "block" }}
                />
              </Link>

              <nav className="l-nav-links" aria-label="Primary navigation">
                <Link href="/fact-check">Fact Check</Link>
                <Link href="/comparison">Comparison</Link>
                <Link href="/scanner">Scanner</Link>
                <Link href="/investigations">Investigations</Link>
              </nav>

              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <LanguageSelector compact id="landing-lang-select" />
                <Link href={isAuthenticated ? "/profile" : "/login"} className="l-btn l-btn-primary l-btn-sm">
                  {isAuthenticated ? "Profile" : "Login"}
                </Link>
              </div>
            </div>
          </header>

          <div className="landing-container l-hero-content">
            <div className="l-hero-copy">
              <h1 id="hero-heading">Know more. <span className="l-accent">Verify everything.</span></h1>
              <p className="l-hero-subtext">
                CIVIQ brings together verified information and public data on India&rsquo;s politics, economy and governance, so you can check a claim before you share it.
              </p>
              <div className="l-hero-actions">
                <Link href={isAuthenticated ? "/dashboard" : "/login"} className="l-btn l-btn-primary">
                  Explore now
                </Link>
                <a href="#how-it-works" className="l-btn l-btn-outline">
                  See how it works
                </a>
              </div>
            </div>

            <div className="l-category-row" aria-label="Civic data categories">
              {CATEGORIES.map((cat) => (
                <Link key={cat.title} href={resolveCategoryHref(cat)} className="l-category-card">
                  <strong>{cat.title}</strong>
                  <span>{cat.desc}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. MULTI-PAGE DIRECTORY */}
        <section className="l-section l-section-tint">
          <div className="landing-container">
            <div className="l-section-header-narrow">
              <h2>Focused tools for public verification.</h2>
              <p className="l-section-lead">
                Open each dedicated page below to verify claims, compare records, scan public figures, or read investigations.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "1.15rem",
              }}
            >
              {CORE_PAGES.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="l-card"
                  style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}
                >
                  <div>
                    <h3 style={{ fontSize: "1.12rem", marginBottom: "0.45rem" }}>{item.title}</h3>
                    <p style={{ fontSize: "0.88rem", color: "var(--muted)" }}>{item.desc}</p>
                  </div>
                  <span style={{ fontSize: "0.86rem", fontWeight: 600, color: "var(--red)" }}>
                    {item.cta} &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4. HOW IT WORKS + LOGIN BANNER */}
        <section id="how-it-works" className="l-section">
          <div className="landing-container">
            <div className="l-section-header-narrow">
              <h2>How CIVIQ checks a claim.</h2>
              <p className="l-section-lead">
                Every verdict follows the same three steps, so you can see exactly where it came from.
              </p>
            </div>

            <ol className="l-steps-grid">
              <li className="l-step-card">
                <span className="l-step-num">1</span>
                <h3>Find the original claim</h3>
                <p>We record who said it, where and when.</p>
              </li>
              <li className="l-step-card">
                <span className="l-step-num">2</span>
                <h3>Match it to a primary source</h3>
                <p>Government data, court filings, affidavits or official releases.</p>
              </li>
              <li className="l-step-card">
                <span className="l-step-num">3</span>
                <h3>Publish the verdict with sources</h3>
                <p>True, false or partial, with the links to check yourself.</p>
              </li>
            </ol>

            <div className="l-newsletter-banner">
              <div className="l-newsletter-copy">
                <h2>Access verified civic data.</h2>
                <p>Sign in with your CIVIQ account to open the dashboard and verification tools.</p>
              </div>

              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
                <Link href={isAuthenticated ? "/dashboard" : "/login"} className="l-btn l-btn-dark">
                  {isAuthenticated ? "Open Dashboard" : "Login"}
                </Link>
                {!isAuthenticated && (
                  <Link href="/register" className="l-btn l-btn-outline" style={{ backgroundColor: "#FFFFFF", color: "#17181D" }}>
                    Register
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="l-footer">
        <div className="landing-container l-footer-top">
          <div>
            <Link href="/" className="l-brand l-footer-logo" aria-label="CIVIQ home">
              <span className="l-brand-mark" aria-hidden="true">
                <span className="l-brand-dot" />
              </span>
              <span className="l-brand-name">CIVIQ</span>
            </Link>
            <p className="l-footer-tagline">Facts. Evidence. Transparency.</p>
          </div>

          <div className="l-footer-col">
            <h3>Quick links</h3>
            <ul>
              <li><Link href="/fact-check">Fact Check</Link></li>
              <li><Link href="/comparison">Comparison</Link></li>
              <li><Link href="/scanner">Scanner</Link></li>
            </ul>
          </div>

          <div className="l-footer-col">
            <h3>Resources</h3>
            <ul>
              <li><Link href="/investigations">Reports</Link></li>
              <li><Link href="/sources">Methodology</Link></li>
              <li><Link href={isAuthenticated ? "/profile" : "/login"}>{isAuthenticated ? "Profile" : "Login"}</Link></li>
            </ul>
          </div>
        </div>

        <div className="landing-container l-footer-bottom">
          <p>&copy; 2026 CIVIQ. All rights reserved.</p>
          <div className="l-footer-legal">
            <Link href="/about">Privacy Policy</Link>
            <Link href="/faq">Terms of Use</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
