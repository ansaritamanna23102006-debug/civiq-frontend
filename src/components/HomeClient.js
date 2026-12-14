"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  AshokaChakraWatermark,
  BookOpenIcon,
  CheckCircleIcon,
  CloseIcon,
  GlobeIcon,
  HeartPulseIcon,
  HeritageSkylineSVG,
  IndiaFlagIcon,
  MapPinIcon,
  ParliamentIcon,
  ScalesIcon,
  ShieldIcon,
  SparklesIcon,
  TrendUpIcon,
  UsersIcon,
} from "./Icons";
import { AreaLineChart, HorizontalProgressList } from "./Charts";
import { SectionHeading } from "./UI";
import {
  BEYOND_HEADLINES_CATEGORIES,
  EDUCATION_INDICATORS,
  GDP_GROWTH_SERIES,
  GLOBAL_PERSPECTIVE_CARDS,
  HEALTHCARE_INDICATORS,
  HERO_STATS,
  POPULATION_TREND_SERIES,
} from "@/data/nationalData";

function StatIcon({ name }) {
  if (name === "users") return <UsersIcon size={21} />;
  if (name === "trend") return <TrendUpIcon size={21} />;
  if (name === "heart") return <HeartPulseIcon size={21} />;
  if (name === "shield") return <ShieldIcon size={21} />;
  return <GlobeIcon size={21} />;
}

export default function HomeClient() {
  const [introOpen, setIntroOpen] = useState(false);
  const [activeChartTab, setActiveChartTab] = useState("gdp");

  return (
    <>
      {/* ==========================================
          SECTION A – HERO (Matches Reference Design)
         ========================================== */}
      <section className="hero-wrapper">
        <div className="hero-bg-photo">
          {/* Right-dominating Parliament photograph */}
          <div className="hero-photo-layer">
            <img
              src="/images/hero-parliament.jpg"
              alt="Indian Parliament House (Sansad Bhavan) with the Indian National Flag flying in golden morning sunlight"
            />
          </div>

          {/* Warm cream & sky soft blending gradient */}
          <div className="hero-blend-overlay" />

          {/* Subtle Ashoka Chakra watermark */}
          <AshokaChakraWatermark className="hero-chakra-watermark" />

          {/* Saffron, white & green diagonal bottom-right ribbon */}
          <div className="hero-corner-ribbon-br" aria-hidden="true">
            <svg viewBox="0 0 290 150" fill="none" style={{ width: "100%", height: "100%" }}>
              <path d="M290 25L95 150H138L290 52V25Z" fill="#FF9933" fillOpacity="0.92" />
              <path d="M290 52L138 150H182L290 80V52Z" fill="#FFFFFF" fillOpacity="0.94" />
              <path d="M290 80L182 150H290V80Z" fill="#138808" fillOpacity="0.9" />
            </svg>
          </div>

          <div className="civiq-container" style={{ position: "relative", zIndex: 4 }}>
            <div className="hero-content-grid">
              <div className="hero-badge-pill">
                <IndiaFlagIcon width={18} height={12} />
                <span>India&apos;s First Civic Intelligence Platform</span>
              </div>

              <h1 className="hero-title">
                <span className="hero-title-black">Understand India.</span>
                <span className="hero-title-red">Beyond the Headlines.</span>
              </h1>

              <p className="hero-desc">
                Explore India&apos;s political landscape, economic performance, and democratic systems — with facts, data and transparency.
              </p>

              <div className="hero-cta-row">
                <Link href="/dashboard" className="btn-primary">
                  <span>Explore Dashboard</span>
                  <ArrowRightIcon size={17} />
                </Link>

                <button
                  type="button"
                  className="hero-watch-btn"
                  onClick={() => setIntroOpen(true)}
                >
                  <span className="hero-play-circle">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ marginLeft: 2 }}>
                      <polygon points="6,3 20,12 6,21" />
                    </svg>
                  </span>
                  <span>Watch Intro</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION B – NATIONAL STATISTICS STRIP
         ========================================== */}
      <div className="civiq-container stats-strip-container">
        <div className="stats-strip-card" aria-label="National Key Indicators">
          {HERO_STATS.map((stat) => (
            <div key={stat.id} className="stats-strip-item">
              <div className="stats-strip-icon">
                <StatIcon name={stat.icon} />
              </div>
              <div>
                <div className="stats-strip-value">{stat.value}</div>
                <div className="stats-strip-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "right", marginTop: "0.45rem" }}>
          <span className="illustrative-note">
            Illustrative snapshot for demonstration &bull; Explore full datasets in Dashboard
          </span>
        </div>
      </div>

      {/* ==========================================
          SECTION C – EXPLORE INDIA
         ========================================== */}
      <section className="explore-india-band">
        <div className="civiq-container">
          <div className="explore-india-grid">
            <div className="explore-india-intro">
              <div className="explore-title-row">
                <span className="explore-red-bar" />
                <h2 className="civiq-h2" style={{ fontSize: "1.8rem" }}>Explore India</h2>
              </div>
              <p className="explore-desc-bordered">
                Dive deeper into the data, history and policies that shape our nation.
              </p>
              <span className="facts-stamp">Facts. Not Opinions.</span>
            </div>

            <div className="explore-cards-row">
              <Link href="/politics" className="explore-mini-card">
                <div className="explore-mini-icon" style={{ background: "#EEF1F6", color: "#17233B" }}>
                  <ParliamentIcon size={28} />
                </div>
                <h3>Politics</h3>
                <p>Know your representatives</p>
                <span className="explore-mini-arrow">
                  <ArrowRightIcon size={14} />
                </span>
              </Link>

              <Link href="/dashboard" className="explore-mini-card">
                <div className="explore-mini-icon" style={{ background: "#FFF1E6", color: "#D96B12" }}>
                  <TrendUpIcon size={28} />
                </div>
                <h3>Economy</h3>
                <p>Track India&apos;s growth</p>
                <span className="explore-mini-arrow">
                  <ArrowRightIcon size={14} />
                </span>
              </Link>

              <Link href="/constitution" className="explore-mini-card">
                <div className="explore-mini-icon" style={{ background: "#EAF6EE", color: "#138808" }}>
                  <ScalesIcon size={28} />
                </div>
                <h3>Constitution</h3>
                <p>Know your rights</p>
                <span className="explore-mini-arrow" style={{ background: "#138808" }}>
                  <ArrowRightIcon size={14} />
                </span>
              </Link>

              <Link href="/map" className="explore-mini-card">
                <div className="explore-mini-icon" style={{ background: "#F2ECF9", color: "#6B3FA0" }}>
                  <MapPinIcon size={28} />
                </div>
                <h3>India Map</h3>
                <p>Explore your state</p>
                <span className="explore-mini-arrow">
                  <ArrowRightIcon size={14} />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="heritage-skyline-wrap">
          <HeritageSkylineSVG />
        </div>
      </section>

      {/* ==========================================
          SECTION D – BEYOND THE HEADLINES
         ========================================== */}
      <section className="civiq-section civiq-section-white">
        <div className="civiq-container">
          <SectionHeading
            kicker="Editorial Pillars"
            title="Beyond the Headlines"
            description="Structured research portals examining the economic, democratic, technological, and infrastructural forces shaping India."
            actionHref="/explore"
            actionLabel="All Research Portals"
          />

          <div className="grid-4">
            {BEYOND_HEADLINES_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className="civiq-card civiq-card-hover"
                style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}
              >
                <div style={{ position: "relative", height: 185, overflow: "hidden" }}>
                  <img
                    src={cat.image}
                    alt={cat.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.35s ease" }}
                  />
                  <span
                    className="civiq-badge"
                    style={{
                      position: "absolute",
                      left: 12,
                      bottom: 12,
                      background: "rgba(255,255,255,0.94)",
                      fontSize: "0.72rem",
                    }}
                  >
                    {cat.metric}
                  </span>
                </div>
                <div style={{ padding: "1.2rem 1.25rem 1.35rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.75rem" }}>
                  <div>
                    <div style={{ fontSize: "0.73rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--civiq-red)", marginBottom: "0.25rem" }}>
                      {cat.kicker}
                    </div>
                    <h3 className="civiq-h3" style={{ marginBottom: "0.4rem" }}>{cat.title}</h3>
                    <p style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)", lineHeight: 1.5 }}>{cat.desc}</p>
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.84rem", fontWeight: 700, color: "var(--civiq-navy)" }}>
                    <span>Open Pillar</span>
                    <ArrowRightIcon size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION E – INDIA THROUGH DATA
         ========================================== */}
      <section className="civiq-section civiq-section-cream">
        <div className="civiq-container">
          <SectionHeading
            kicker="Interactive National Analytics"
            title="India Through Data"
            description="Inspect long-term economic growth, demographic transformation, healthcare delivery, and educational indicators in one view."
            actionHref="/dashboard"
            actionLabel="Open Full Dashboard"
          />

          <div style={{ marginBottom: "1.5rem", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
            <div className="civiq-tabs" role="tablist">
              <button
                type="button"
                className={`civiq-tab ${activeChartTab === "gdp" ? "active" : ""}`}
                onClick={() => setActiveChartTab("gdp")}
              >
                GDP Growth (%)
              </button>
              <button
                type="button"
                className={`civiq-tab ${activeChartTab === "population" ? "active" : ""}`}
                onClick={() => setActiveChartTab("population")}
              >
                Population Trends (M)
              </button>
            </div>
            <span className="illustrative-note">Hover chart points for exact values (Illustrative series)</span>
          </div>

          <div className="grid-2" style={{ marginBottom: "1.5rem" }}>
            <div className="civiq-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "0.75rem" }}>
                <div>
                  <h3 className="civiq-h3">
                    {activeChartTab === "gdp" ? "Real GDP Growth Trajectory (%)" : "Population Expansion (Millions)"}
                  </h3>
                  <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)" }}>
                    {activeChartTab === "gdp"
                      ? "Annual real GDP growth vs illustrative long-term trend benchmark"
                      : "Decadal demographic growth from 1971 to 2025 projections"}
                  </p>
                </div>
                <span className="civiq-badge civiq-badge-red">
                  {activeChartTab === "gdp" ? "2019–2025*" : "1971–2025*"}
                </span>
              </div>

              {activeChartTab === "gdp" ? (
                <AreaLineChart
                  data={GDP_GROWTH_SERIES}
                  xKey="label"
                  yKey="value"
                  secondaryKey="target"
                  primaryLabel="GDP Growth"
                  secondaryLabel="Trend Target"
                  unit="%"
                  color="#B5121B"
                  secondaryColor="#D4A017"
                />
              ) : (
                <AreaLineChart
                  data={POPULATION_TREND_SERIES}
                  xKey="label"
                  yKey="value"
                  primaryLabel="Population"
                  unit="M"
                  color="#17233B"
                />
              )}
            </div>

            <div className="grid-2" style={{ gap: "1.25rem" }}>
              <div className="civiq-card">
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "1rem" }}>
                  <span style={{ color: "var(--civiq-red)" }}>
                    <HeartPulseIcon size={20} />
                  </span>
                  <h3 className="civiq-h3">Healthcare Indicators</h3>
                </div>
                <HorizontalProgressList items={HEALTHCARE_INDICATORS} maxOverride={100} />
              </div>

              <div className="civiq-card">
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "1rem" }}>
                  <span style={{ color: "var(--civiq-navy)" }}>
                    <BookOpenIcon size={20} />
                  </span>
                  <h3 className="civiq-h3">Education Indicators</h3>
                </div>
                <HorizontalProgressList items={EDUCATION_INDICATORS} maxOverride={100} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION F – EXPLORE DEMOCRACY
         ========================================== */}
      <section className="civiq-section civiq-section-white">
        <div className="civiq-container">
          <SectionHeading
            kicker="Civic Foundations"
            title="Explore Democracy"
            description="Understand the constitutional architecture, historical milestones, political institutions, and governing structure of the Republic of India."
          />

          <div className="grid-4">
            {[
              {
                title: "Constitution of India",
                desc: "Explore the Preamble, Fundamental Rights, Directive Principles, Amendments, and interactive digital reader.",
                href: "/constitution",
                tag: "395+ Articles",
                icon: <ScalesIcon size={24} />,
              },
              {
                title: "History of Indian Democracy",
                desc: "Journey across nine pivotal eras from 1947 Independence to 2026 reforms and scientific milestones.",
                href: "/history",
                tag: "1947–2026",
                icon: <BookOpenIcon size={24} />,
              },
              {
                title: "Political Parties",
                desc: "Neutral, equal-treatment directory of national parties, regional parties, alliances, and seat shares.",
                href: "/politics",
                tag: "Multi-Party",
                icon: <UsersIcon size={24} />,
              },
              {
                title: "Current Government",
                desc: "View the Prime Minister profile, Union Cabinet portfolios, Opposition leadership, and House composition.",
                href: "/ruling-pm",
                tag: "Parliament",
                icon: <ParliamentIcon size={24} />,
              },
            ].map((item) => (
              <Link key={item.title} href={item.href} className="civiq-card civiq-card-hover" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.9rem" }}>
                    <div style={{ width: 46, height: 46, borderRadius: 12, background: "var(--civiq-cream)", color: "var(--civiq-red)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {item.icon}
                    </div>
                    <span className="civiq-badge civiq-badge-gold">{item.tag}</span>
                  </div>
                  <h3 className="civiq-h3" style={{ marginBottom: "0.4rem" }}>{item.title}</h3>
                  <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>{item.desc}</p>
                </div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem", fontWeight: 700, color: "var(--civiq-red)" }}>
                  <span>Explore Section</span>
                  <ArrowRightIcon size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION G – TRANSPARENCY & ACCOUNTABILITY
         ========================================== */}
      <section className="civiq-section civiq-section-cream">
        <div className="civiq-container">
          <SectionHeading
            kicker="Citizen Accountability Suite"
            title="Promises Made. Progress Measured."
            description="Compare party manifestos, verify election promises against documented evidence, and inspect representative disclosures side by side."
            actionHref="/promises"
            actionLabel="Open Promises Tracker"
          />

          <div className="grid-4">
            {[
              {
                title: "Manifestos",
                desc: "Searchable library across employment, healthcare, agriculture, infrastructure, and women empowerment.",
                href: "/manifesto",
                badge: "9 Policy Categories",
              },
              {
                title: "Election Promises",
                desc: "Status tracking across Completed, Partially Completed, In Progress, Not Completed, and Insufficient Evidence.",
                href: "/promises",
                badge: "Evidence Ledger",
              },
              {
                title: "Politician Comparison",
                desc: "Side-by-side comparison of education, assets, liabilities, parliamentary attendance & questions asked.",
                href: "/comparison",
                badge: "Side-by-Side",
              },
              {
                title: "Public Records",
                desc: "Explore institutional methodology, primary public registers, and transparent citation standards.",
                href: "/sources",
                badge: "Verified Method",
              },
            ].map((card) => (
              <Link key={card.title} href={card.href} className="civiq-card civiq-card-hover" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
                <div>
                  <span className="civiq-badge civiq-badge-navy" style={{ marginBottom: "0.8rem" }}>{card.badge}</span>
                  <h3 className="civiq-h3" style={{ marginBottom: "0.45rem" }}>{card.title}</h3>
                  <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>{card.desc}</p>
                </div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.85rem", fontWeight: 700, color: "var(--civiq-red)" }}>
                  <span>Inspect Records</span>
                  <ArrowRightIcon size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION H – INDIA IN GLOBAL PERSPECTIVE
         ========================================== */}
      <section className="civiq-section civiq-section-white">
        <div className="civiq-container">
          <SectionHeading
            kicker="International Benchmarks"
            title="India in Global Perspective"
            description="Benchmarking India's international standing across six foundational dimensions with reporting years and methodology."
            actionHref="/ranking"
            actionLabel="View All Global Rankings"
          />

          <div className="grid-3">
            {GLOBAL_PERSPECTIVE_CARDS.map((item) => (
              <Link key={item.title} href={item.href} className="civiq-card civiq-card-hover" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
                <div>
                  <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--civiq-text-muted)" }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--civiq-navy)", margin: "0.2rem 0" }}>
                    {item.rank}
                  </div>
                  <div style={{ fontSize: "0.84rem", color: "var(--civiq-red)", fontWeight: 600 }}>
                    {item.metric}
                  </div>
                </div>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--civiq-cream)", color: "var(--civiq-navy)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <ArrowRightIcon size={16} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION I – FINAL CTA
         ========================================== */}
      <section
        style={{
          background: "linear-gradient(135deg, #17233B 0%, #233352 65%, #3B1820 100%)",
          color: "#FFFFFF",
          padding: "4.5rem 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="civiq-container" style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
          <span
            className="civiq-badge"
            style={{
              background: "rgba(212, 160, 23, 0.16)",
              borderColor: "rgba(212, 160, 23, 0.45)",
              color: "#F3CE68",
              marginBottom: "1.1rem",
            }}
          >
            <SparklesIcon size={14} />
            <span>Facts. Not Opinions.</span>
          </span>
          <h2 style={{ fontSize: "clamp(1.75rem, 3.6vw, 2.75rem)", fontWeight: 900, lineHeight: 1.15, marginBottom: "1rem" }}>
            An Informed Citizen Builds a Stronger Nation.
          </h2>
          <p style={{ color: "rgba(255,255,255,0.78)", maxWidth: 620, margin: "0 auto 2rem", fontSize: "1.02rem" }}>
            Navigate India&apos;s constitutional rights, state-level metrics, parliamentary data, and international benchmarks from one unified civic workspace.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem" }}>
            <Link href="/dashboard" className="btn-primary">
              <span>Explore CIVIQ</span>
              <ArrowRightIcon size={17} />
            </Link>
            <Link href="/assistant" className="btn-secondary">
              <span>Ask CIVIQ Assistant</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Intro Modal ("Watch Intro") */}
      {introOpen && (
        <div className="civiq-modal-backdrop" onClick={() => setIntroOpen(false)} role="dialog" aria-modal="true" aria-label="CIVIQ Platform Introduction">
          <div className="civiq-modal-box" onClick={(e) => e.stopPropagation()} style={{ padding: "1.75rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <IndiaFlagIcon width={20} height={14} />
                <h3 className="civiq-h3">Welcome to CIVIQ — Platform Walkthrough</h3>
              </div>
              <button
                type="button"
                onClick={() => setIntroOpen(false)}
                aria-label="Close intro"
                style={{
                  border: "1px solid var(--civiq-border)",
                  background: "var(--civiq-cream)",
                  borderRadius: "8px",
                  width: 34,
                  height: 34,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <CloseIcon size={16} />
              </button>
            </div>

            <div
              style={{
                background: "linear-gradient(135deg, #17233B 0%, #970D16 100%)",
                borderRadius: "14px",
                padding: "1.6rem",
                color: "#FFFFFF",
                marginBottom: "1.25rem",
              }}
            >
              <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#F3CE68", marginBottom: "0.4rem" }}>
                Civic Intelligence Briefing
              </div>
              <div style={{ fontSize: "1.35rem", fontWeight: 800, marginBottom: "0.5rem" }}>
                Understand India. Decide Better.
              </div>
              <p style={{ fontSize: "0.92rem", color: "rgba(255,255,255,0.84)", lineHeight: 1.55 }}>
                CIVIQ brings together constitutional education, macroeconomic dashboards, state-by-state mapping, neutral political directories, and promise accountability in one non-partisan platform.
              </p>
            </div>

            <div className="grid-2" style={{ gap: "0.85rem", marginBottom: "1.25rem" }}>
              {[
                { label: "National Dashboard", desc: "GDP, CPI, literacy & state metrics", href: "/dashboard" },
                { label: "Constitution Book", desc: "Original Articles + plain explanations", href: "/constitution-book" },
                { label: "Politician Comparison", desc: "Neutral side-by-side public disclosures", href: "/comparison" },
                { label: "Interactive India Map", desc: "Explore 28 states & Union Territories", href: "/map" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIntroOpen(false)}
                  style={{
                    padding: "0.8rem",
                    borderRadius: "10px",
                    border: "1px solid var(--civiq-border)",
                    background: "var(--civiq-offwhite)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.55rem",
                  }}
                >
                  <span style={{ color: "var(--civiq-red)", marginTop: 2 }}>
                    <CheckCircleIcon size={16} />
                  </span>
                  <div>
                    <strong style={{ fontSize: "0.9rem", color: "var(--civiq-navy)", display: "block" }}>{item.label}</strong>
                    <span style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)" }}>{item.desc}</span>
                  </div>
                </Link>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem" }}>
              <button type="button" className="btn-secondary btn-sm" onClick={() => setIntroOpen(false)}>
                Close
              </button>
              <Link href="/dashboard" className="btn-primary btn-sm" onClick={() => setIntroOpen(false)}>
                Go to Dashboard
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
