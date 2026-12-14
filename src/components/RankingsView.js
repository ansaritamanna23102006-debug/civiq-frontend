"use client";

import React, { useMemo, useState } from "react";
import { ChartCard, PageHeader, SectionHeading } from "@/components/UI";
import { AreaLineChart } from "@/components/Charts";
import { GlobeIcon, SearchIcon } from "@/components/Icons";
import { GLOBAL_RANKINGS_DATA, RANKING_CATEGORIES } from "@/data/accountabilityData";

export default function RankingsView() {
  const [selectedCategory, setSelectedCategory] = useState("Economy");
  const [yearFilter, setYearFilter] = useState("All");
  const [countrySearch, setCountrySearch] = useState("");

  const activeEntry = useMemo(
    () => GLOBAL_RANKINGS_DATA.find((r) => r.category === selectedCategory) || GLOBAL_RANKINGS_DATA[0],
    [selectedCategory]
  );

  const filteredOverview = useMemo(() => {
    if (yearFilter === "All") return GLOBAL_RANKINGS_DATA;
    return GLOBAL_RANKINGS_DATA.filter((r) => r.year.includes(yearFilter));
  }, [yearFilter]);

  const filteredPeers = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return activeEntry.peers;
    return activeEntry.peers.filter((p) => p.country.toLowerCase().includes(q));
  }, [activeEntry, countrySearch]);

  return (
    <div>
      <PageHeader
        kicker="International Benchmarking"
        title="Where Does India Stand?"
        description="Explore India's position across global economic, social, technological, environmental, and competitiveness indices — always accompanied by source, reporting year, and methodology."
        badge={
          <span className="illustrative-note">
            10 Global Categories &bull; Reporting Years &amp; Methodologies Displayed
          </span>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
        {/* Category & Year Filter Bar */}
        <div
          className="civiq-card"
          style={{
            marginBottom: "1.75rem",
            padding: "1.1rem 1.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <GlobeIcon size={18} />
              <strong style={{ fontSize: "0.95rem", color: "var(--civiq-navy)" }}>Select Index Category</strong>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <label htmlFor="rank-year" style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>
                Reporting Year:
              </label>
              <select
                id="rank-year"
                className="civiq-select"
                style={{ width: "auto", minWidth: 140 }}
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
              >
                <option value="All">All Years</option>
                <option value="2024">2024</option>
                <option value="2023">2023/24</option>
              </select>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
            {RANKING_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`civiq-badge ${selectedCategory === cat ? "civiq-badge-red" : "civiq-badge-muted"}`}
                style={{ cursor: "pointer", padding: "0.38rem 0.85rem" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Category Deep Dive */}
        <div className="grid-2" style={{ marginBottom: "2.5rem" }}>
          <div className="civiq-card" style={{ borderTop: "4px solid var(--civiq-red)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.1rem" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.7rem" }}>
                <span className="civiq-badge civiq-badge-navy">{activeEntry.category}</span>
                <span className="civiq-badge civiq-badge-gold">Reporting Year: {activeEntry.year}</span>
              </div>
              <h2 className="civiq-h2" style={{ fontSize: "1.6rem", marginBottom: "0.6rem" }}>
                {activeEntry.indexName}
              </h2>

              <div style={{ display: "flex", alignItems: "baseline", gap: "0.85rem", margin: "1rem 0" }}>
                <div style={{ fontSize: "2.8rem", fontWeight: 900, color: "var(--civiq-red)", lineHeight: 1 }}>
                  #{activeEntry.indiaRank}
                </div>
                <div style={{ fontSize: "0.95rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>
                  out of {activeEntry.totalCountries} evaluated countries &bull; Score/Metric:{" "}
                  <strong style={{ color: "var(--civiq-navy)" }}>{activeEntry.score}</strong>
                </div>
              </div>
            </div>

            <div className="civiq-card-cream" style={{ padding: "1rem" }}>
              <div style={{ fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: "var(--civiq-navy)", marginBottom: "0.3rem" }}>
                Source &amp; Methodology
              </div>
              <div style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--civiq-red)", marginBottom: "0.25rem" }}>
                {activeEntry.source} ({activeEntry.year})
              </div>
              <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>
                {activeEntry.methodology}
              </p>
            </div>
          </div>

          <ChartCard
            title={`Historical Rank Trajectory: ${activeEntry.category}`}
            subtitle="Lower rank number represents stronger relative global position"
            source={`${activeEntry.source} (${activeEntry.year})`}
          >
            <AreaLineChart
              data={activeEntry.trend}
              xKey="label"
              yKey="value"
              primaryLabel="Global Rank #"
              color="#17233B"
            />
          </ChartCard>
        </div>

        {/* Peer Country Comparison Table */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "1rem", marginBottom: "1.25rem" }}>
          <SectionHeading
            kicker="Peer Comparison"
            title={`${activeEntry.category} Country Table`}
            description={`Comparing India against global peers in ${activeEntry.indexName}.`}
          />
          <div style={{ position: "relative", minWidth: 240 }}>
            <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
              <SearchIcon size={15} />
            </span>
            <input
              type="text"
              className="civiq-input"
              style={{ paddingLeft: "2.1rem" }}
              placeholder="Search country..."
              value={countrySearch}
              onChange={(e) => setCountrySearch(e.target.value)}
            />
          </div>
        </div>

        <div className="civiq-table-wrap" style={{ marginBottom: "3rem" }}>
          <table className="civiq-table">
            <thead>
              <tr>
                <th>Global Rank</th>
                <th>Country</th>
                <th>Score / Indicator</th>
                <th>Source &amp; Year</th>
              </tr>
            </thead>
            <tbody>
              {filteredPeers.map((peer) => {
                const isIndia = peer.country.startsWith("India");
                return (
                  <tr key={peer.country} style={{ background: isIndia ? "var(--civiq-red-soft)" : undefined }}>
                    <td><strong style={{ color: isIndia ? "var(--civiq-red)" : "var(--civiq-navy)" }}>#{peer.rank}</strong></td>
                    <td><strong style={{ color: "var(--civiq-navy)" }}>{peer.country}</strong></td>
                    <td><strong>{peer.metric}</strong></td>
                    <td style={{ color: "var(--civiq-text-muted)", fontSize: "0.84rem" }}>
                      {activeEntry.source} &bull; {activeEntry.year}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* All Categories Overview Grid */}
        <SectionHeading
          kicker="Summary Matrix"
          title="All 10 Global Indices Overview"
          description="Click any card to inspect its methodology, historical chart, and peer comparison."
        />

        <div className="grid-3">
          {filteredOverview.map((item) => (
            <button
              key={item.category}
              type="button"
              onClick={() => {
                setSelectedCategory(item.category);
                window.scrollTo({ top: 180, behavior: "smooth" });
              }}
              className="civiq-card civiq-card-hover"
              style={{
                textAlign: "left",
                cursor: "pointer",
                borderColor: item.category === selectedCategory ? "var(--civiq-red)" : "var(--civiq-border)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.55rem" }}>
                <span className="civiq-badge civiq-badge-navy">{item.category}</span>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>{item.year}</span>
              </div>
              <div style={{ fontSize: "1.6rem", fontWeight: 900, color: "var(--civiq-red)" }}>
                #{item.indiaRank} <span style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>/ {item.totalCountries}</span>
              </div>
              <strong style={{ display: "block", fontSize: "0.95rem", color: "var(--civiq-navy)", margin: "0.25rem 0" }}>
                {item.indexName}
              </strong>
              <span style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)" }}>{item.source}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
