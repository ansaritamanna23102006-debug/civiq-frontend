"use client";

import React, { useMemo, useState } from "react";
import { PageHeader, SectionHeading } from "@/components/UI";
import { HISTORY_PERIODS } from "@/data/historyData";

const EVENT_CATEGORIES = ["All", "Political", "Economic", "Laws & Reforms", "Scientific"];

export default function HistoryPage() {
  const [selectedPeriodId, setSelectedPeriodId] = useState(HISTORY_PERIODS[0].id);
  const [categoryFilter, setCategoryFilter] = useState("All");

  const activePeriod = useMemo(
    () => HISTORY_PERIODS.find((p) => p.id === selectedPeriodId) || HISTORY_PERIODS[0],
    [selectedPeriodId]
  );

  const filteredEvents = useMemo(() => {
    if (categoryFilter === "All") return activePeriod.events;
    return activePeriod.events.filter((e) => e.category === categoryFilter);
  }, [activePeriod, categoryFilter]);

  return (
    <div>
      <PageHeader
        kicker="Historical Timeline (1947–2026)"
        title="India's Journey Since Independence"
        description="Explore nine transformative eras of independent India — tracing political milestones, Prime Ministers, economic shifts, constitutional laws, and scientific achievements."
        badge={<span className="civiq-badge civiq-badge-gold">9 Eras &bull; 1947 to 2026</span>}
      />

      <div className="civiq-container" style={{ paddingTop: "2.25rem", paddingBottom: "4rem" }}>
        {/* Horizontal Interactive Era Selector */}
        <div
          className="civiq-card"
          style={{
            marginBottom: "2rem",
            padding: "1rem",
            overflowX: "auto",
          }}
        >
          <div style={{ display: "flex", gap: "0.6rem", minWidth: "max-content" }}>
            {HISTORY_PERIODS.map((p) => {
              const active = p.id === activePeriod.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPeriodId(p.id)}
                  style={{
                    padding: "0.65rem 1rem",
                    borderRadius: "10px",
                    border: active ? "1.5px solid var(--civiq-red)" : "1px solid var(--civiq-border)",
                    background: active ? "var(--civiq-red-soft)" : "var(--civiq-offwhite)",
                    color: active ? "var(--civiq-red-deep)" : "var(--civiq-navy)",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.16s ease",
                  }}
                >
                  <div style={{ fontSize: "0.86rem", fontWeight: 800 }}>{p.range}</div>
                  <div style={{ fontSize: "0.74rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>{p.title}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Era Detail */}
        <div className="grid-2" style={{ alignItems: "stretch", marginBottom: "2rem" }}>
          <div className="civiq-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.25rem" }}>
            <div>
              <span className="civiq-badge civiq-badge-red" style={{ marginBottom: "0.7rem" }}>
                {activePeriod.range}
              </span>
              <h2 className="civiq-h2" style={{ marginBottom: "0.75rem" }}>
                {activePeriod.title}
              </h2>
              <p style={{ fontSize: "0.98rem", color: "var(--civiq-text-muted)", lineHeight: 1.7 }}>
                {activePeriod.overview}
              </p>
            </div>

            <div>
              <div style={{ fontSize: "0.76rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--civiq-navy)", marginBottom: "0.5rem" }}>
                Prime Ministers in This Era
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                {activePeriod.primeMinisters.map((pm) => (
                  <span key={pm} className="civiq-badge civiq-badge-navy">
                    {pm}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="civiq-card" style={{ padding: 0, overflow: "hidden", minHeight: 270 }}>
            <img
              src={activePeriod.image}
              alt={`${activePeriod.range} - ${activePeriod.title}`}
              style={{ width: "100%", height: "100%", objectFit: "cover", maxHeight: 340 }}
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "1rem", marginBottom: "1.5rem" }}>
          <SectionHeading
            kicker={activePeriod.range}
            title="Key Events, Laws & Reforms"
          />
          <div className="civiq-tabs">
            {EVENT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`civiq-tab ${categoryFilter === cat ? "active" : ""}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="civiq-card" style={{ textAlign: "center", color: "var(--civiq-text-muted)", marginBottom: "2rem" }}>
            No events under &ldquo;{categoryFilter}&rdquo; in {activePeriod.range}. Select &ldquo;All&rdquo; to see every milestone.
          </div>
        ) : (
          <div
            style={{
              position: "relative",
              paddingLeft: "1.75rem",
              borderLeft: "2.5px solid var(--civiq-red)",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              marginBottom: "2.25rem",
            }}
          >
            {filteredEvents.map((ev) => (
              <div
                key={`${ev.year}-${ev.title}`}
                className="civiq-card civiq-card-hover"
                style={{ position: "relative" }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-2.32rem",
                    top: "1.5rem",
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    background: "var(--civiq-red)",
                    border: "3px solid var(--civiq-ivory)",
                    boxShadow: "0 0 0 1.5px var(--civiq-red)",
                  }}
                />
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.45rem" }}>
                  <strong style={{ fontSize: "1rem", color: "var(--civiq-red)" }}>{ev.year}</strong>
                  <span className="civiq-badge civiq-badge-gold">{ev.category}</span>
                </div>
                <h3 className="civiq-h3" style={{ marginBottom: "0.35rem" }}>{ev.title}</h3>
                <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.58 }}>{ev.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* Economic & Scientific Pillars */}
        <div className="grid-2">
          <div className="civiq-card-cream">
            <span className="civiq-badge civiq-badge-navy" style={{ marginBottom: "0.6rem" }}>Economic Developments</span>
            <h3 className="civiq-h3" style={{ marginBottom: "0.4rem" }}>Economy &amp; Institutions ({activePeriod.range})</h3>
            <p style={{ fontSize: "0.92rem", color: "var(--civiq-text)", lineHeight: 1.65 }}>
              {activePeriod.economicDevelopments}
            </p>
          </div>
          <div className="civiq-card-cream">
            <span className="civiq-badge civiq-badge-green" style={{ marginBottom: "0.6rem" }}>Scientific Achievements</span>
            <h3 className="civiq-h3" style={{ marginBottom: "0.4rem" }}>Science, Space &amp; Tech ({activePeriod.range})</h3>
            <p style={{ fontSize: "0.92rem", color: "var(--civiq-text)", lineHeight: 1.65 }}>
              {activePeriod.scientificAchievements}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
