"use client";

import React from "react";
import { OVERVIEW_CARDS } from "@/data/historyData";
import { HISTORICAL_SOURCES, HISTORY_IMAGES } from "@/data/historyMedia";
import HistoryTimelineSection from "@/components/history/HistoryTimelineSection";
import {
  GeographicalEvolutionSection,
  PoliticalDemocracySection,
} from "@/components/history/HistoryPoliticalAndMap";
import {
  EconomySection,
  EducationAndPopulationSection,
  HealthcareDefenceScienceInfraSection,
  MajorNationalEventsSection,
} from "@/components/history/HistoryDataSections";
import { SourceReferenceSection } from "@/components/history/HistoryShared";
import "./history.css";

const HERO_COLLAGE = [
  { key: "pm-nehru", label: "1947–64 • Early Republic" },
  { key: "ev-republic-1950", label: "1950 • Constitution Adopted" },
  { key: "ev-bhakra-dam", label: "1950s–60s • Major Infrastructure" },
  { key: "ev-green-revolution", label: "1965–70s • Green Revolution" },
  { key: "ev-chandrayaan-3", label: "2023 • Chandrayaan-3" },
  { key: "ev-parliament-new", label: "2023 • New Parliament" },
];

const QUICK_JUMP_LINKS = [
  { href: "#overview", label: "Overview" },
  { href: "#india-through-decades", label: "9 Historical Eras" },
  { href: "#political-history", label: "Democracy & PMs" },
  { href: "#map-evolution", label: "Map Evolution" },
  { href: "#economic-history", label: "Economy & GDP" },
  { href: "#literacy-education", label: "Education" },
  { href: "#population-journey", label: "Population" },
  { href: "#healthcare-evolution", label: "Healthcare" },
  { href: "#defence-journey", label: "Defence" },
  { href: "#science-technology", label: "Science & Tech" },
  { href: "#infrastructure-society", label: "Infra & Society" },
  { href: "#events-archive", label: "Events Archive" },
  { href: "#all-sources", label: "All Sources" },
];

export default function HistoryPage() {
  return (
    <div className="hist-root">
      {/* Section 4: Editorial National Archive Hero */}
      <section className="hist-hero">
        <div className="civiq-container">
          <div className="hist-hero-grid">
            <div>
              <div className="hist-hero-kicker">
                <span className="bar" />
                <span>The History of India &bull; National Archive</span>
              </div>
              <h1 className="hist-hero-title">THE JOURNEY OF INDIA</h1>
              <div className="hist-hero-sub">
                1947 &ndash; 2026 &bull; From Independence to a Modern Nation
              </div>
              <p className="hist-hero-desc">
                Explore India&rsquo;s political transformation, geographical evolution, economic growth, social development, scientific achievements, and journey as the world&rsquo;s largest democracy.
              </p>

              <div className="hist-hero-actions">
                <a href="#india-through-decades" className="btn-primary">
                  Explore Timeline &darr;
                </a>
                <a href="#economic-history" className="btn-secondary">
                  Explore Historical Data &rarr;
                </a>
              </div>
            </div>

            {/* Verified Multi-Era Historical Collage */}
            <div className="hist-collage" aria-label="Historical photographs across eras">
              {HERO_COLLAGE.map((item) => {
                const img = HISTORY_IMAGES[item.key];
                if (!img) return null;
                return (
                  <div key={item.key} className="hist-collage-tile">
                    <img src={img.src} alt={img.caption} />
                    <div className="hist-collage-cap">{item.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 5: National Development Overview */}
          <div id="overview" className="hist-overview-grid">
            {OVERVIEW_CARDS.map((card) => (
              <div key={card.id} className="hist-overview-card" data-tone={card.tone}>
                <div>
                  <div className="hist-overview-label">{card.label}</div>
                  <div className="hist-overview-val">{card.value}</div>
                  <p className="hist-overview-detail">{card.detail}</p>
                </div>
                <a
                  href={card.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hist-source-link"
                >
                  Source: {card.sourceName} &#8599;
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Archive Navigation */}
      <div className="hist-subnav-wrap">
        <div className="civiq-container">
          <nav className="hist-subnav" aria-label="History archive sections">
            {QUICK_JUMP_LINKS.map((lnk) => (
              <a key={lnk.href} href={lnk.href}>
                {lnk.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Historical Archive Sections */}
      <div className="civiq-container" style={{ paddingBottom: "3.5rem" }}>
        <HistoryTimelineSection />
        <PoliticalDemocracySection />
        <GeographicalEvolutionSection />
        <EconomySection />
        <EducationAndPopulationSection />
        <HealthcareDefenceScienceInfraSection />
        <MajorNationalEventsSection />

        {/* Section 19 Master Source Registry */}
        <section id="all-sources" className="hist-section" style={{ borderBottom: "none" }}>
          <div className="hist-sec-heading">
            <div>
              <div className="civiq-kicker">Section 19 &bull; Radical Citation Transparency</div>
              <h2 className="civiq-h2">Authoritative Institutional Sources</h2>
              <p className="civiq-lead" style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}>
                Every historical claim, portrait, and statistical series is linked to primary Indian government, statutory, Census, RBI, ISRO, or international archives.
              </p>
            </div>
          </div>

          <SourceReferenceSection
            sourceIds={HISTORICAL_SOURCES.map((s) => s.id)}
            title="Complete Source Directory"
          />

          <div className="hist-closing">
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.25rem, 2.2vw, 1.65rem)", margin: 0 }}>
              Understand India&rsquo;s Past. Measure Its Progress. Explore Its Future.
            </h2>
            <p style={{ marginTop: "0.5rem", fontSize: "0.92rem", color: "#E8DED2" }}>
              Perspective Prism &ndash; Understand India. Decide Better. &bull; Facts. Not Opinions.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
