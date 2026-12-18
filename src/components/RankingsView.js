"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChartCard, PageHeader, SectionHeading, StatCard } from "@/components/UI";
import { AreaLineChart } from "@/components/Charts";
import { AwardIcon, GlobeIcon, SearchIcon, ShieldIcon, TrendUpIcon } from "@/components/Icons";
import { GLOBAL_RANKINGS_DATA, RANKING_CATEGORIES } from "@/data/accountabilityData";
import { STATES_DATA } from "@/data/statesData";
import { fetchDashboardMacro } from "@/services/dashboardService";

const fmtUsdBn = (bn) => (bn >= 1000 ? `$${(bn / 1000).toFixed(2)}T` : `$${Math.round(bn)}B`);
const fmtPopM = (m) => (m >= 1000 ? `${(m / 1000).toFixed(2)}B` : `${Math.round(m)}M`);

// Swap the Economy and Population entries for live IMF WEO ranks; other indices stay as published.
function withLiveRanks(base, ranks) {
  const live = {
    Economy: ranks?.gdp && { r: ranks.gdp, fmt: fmtUsdBn },
    Population: ranks?.population && { r: ranks.population, fmt: fmtPopM },
  };
  return base.map((entry) => {
    const l = live[entry.category];
    if (!l) return entry;
    return {
      ...entry,
      indiaRank: l.r.rank,
      totalCountries: l.r.total,
      score: l.fmt(l.r.value),
      year: String(l.r.year),
      source: "IMF World Economic Outlook (live)",
      trend: l.r.trend.filter((t) => t.value !== null),
      peers: l.r.top.map((t) => ({ country: t.country, rank: t.rank, metric: l.fmt(t.value) })),
    };
  });
}

const STATE_SORT_KEYS = [
<<<<<<< Updated upstream
  { id: "developmentScore", label: "SDG India Index 2023-24 (NITI Aayog)", desc: true },
  { id: "gdpLakhCr", label: "Economy (GSDP)", desc: true },
  { id: "literacy", label: "Literacy Rate", desc: true },
  { id: "eduIndex", label: "Education Index", desc: true },
  { id: "healthIndex", label: "Healthcare Index", desc: true },
  { id: "crimeRate", label: "Lowest Crime Index", desc: false },
=======
  { id: "literacy", label: "Literacy (PLFS 2023–24)", desc: true },
  { id: "gdpLakhCr", label: "GSDP (FY 2023–24)", desc: true },
  { id: "pop2026", label: "Projected Pop. (2026)", desc: true },
  { id: "pop2011", label: "Census Pop. (2011)", desc: true },
  { id: "instBirths", label: "Institutional Births (NFHS-5)", desc: true },
  { id: "immunization", label: "Immunization (NFHS-5)", desc: true },
>>>>>>> Stashed changes
];

export default function RankingsView() {
  const [viewMode, setViewMode] = useState("states"); // "states" | "global"
  const [stateMetric, setStateMetric] = useState("literacy");
  const [stateSearch, setStateSearch] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("Economy");
  const [yearFilter, setYearFilter] = useState("All");
  const [countrySearch, setCountrySearch] = useState("");
  const [rankings, setRankings] = useState(GLOBAL_RANKINGS_DATA);

  useEffect(() => {
    const controller = new AbortController();
    fetchDashboardMacro({ signal: controller.signal })
      .then((macro) => setRankings(withLiveRanks(GLOBAL_RANKINGS_DATA, macro?.ranks)))
      .catch(() => { }); // keep the published figures if the IMF feed is down
    return () => controller.abort();
  }, []);

  const topEconomy = useMemo(
    () => [...STATES_DATA].filter((s) => s.gdpLakhCr !== null).sort((a, b) => b.gdpLakhCr - a.gdpLakhCr)[0],
    []
  );
  const topLiteracy = useMemo(
    () => [...STATES_DATA].filter((s) => s.literacy !== null).sort((a, b) => b.literacy - a.literacy)[0],
    []
  );
  const topInstBirths = useMemo(
    () => [...STATES_DATA].filter((s) => s.instBirths !== null).sort((a, b) => b.instBirths - a.instBirths)[0],
    []
  );
  const lowestImr = useMemo(
    () => [...STATES_DATA].filter((s) => s.imr2021 !== null).sort((a, b) => a.imr2021 - b.imr2021)[0],
    []
  );

  const sortedStates = useMemo(() => {
    const cfg = STATE_SORT_KEYS.find((k) => k.id === stateMetric) || STATE_SORT_KEYS[0];
    const q = stateSearch.trim().toLowerCase();
    return [...STATES_DATA]
      .filter((s) => !q || s.name.toLowerCase().includes(q) || s.capital.toLowerCase().includes(q))
      .sort((a, b) => {
        const av = a[cfg.id];
        const bv = b[cfg.id];
        if (av === null || av === undefined) return 1;
        if (bv === null || bv === undefined) return -1;
        return cfg.desc ? bv - av : av - bv;
      });
  }, [stateMetric, stateSearch]);

  const activeEntry = useMemo(
    () => rankings.find((r) => r.category === selectedCategory) || rankings[0],
    [rankings, selectedCategory]
  );

  const filteredOverview = useMemo(() => {
    if (yearFilter === "All") return rankings;
    return rankings.filter((r) => r.year.includes(yearFilter));
  }, [rankings, yearFilter]);

  const filteredPeers = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return activeEntry.peers;
    return activeEntry.peers.filter((p) => p.country.toLowerCase().includes(q));
  }, [activeEntry, countrySearch]);

  return (
    <div>
      <PageHeader
        kicker="Benchmarks & Leaderboards"
        title={
          <>
            India State &amp; UT{" "}
            <span style={{ color: "var(--civiq-red)" }}>Rankings</span>
          </>
        }
        description="Compare all 28 Indian States and 8 Union Territories across verified GSDP (FY 2023–24), PLFS Literacy (2023–24), Census 2011 & 2026 Projections, and NFHS-5/SRS health indicators — without mixing incomparable cohorts."
        badge={
          <span className="illustrative-note">
            Source-Backed State &amp; UT Dataset (36 Jurisdictions) &bull; Official NSO / RGI / NFHS-5 / MoSPI Metrics
          </span>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "1.75rem", paddingBottom: "4rem" }}>
        {/* View Mode Tabs */}
        <div className="civiq-tabs" role="tablist" aria-label="Rankings view mode" style={{ marginBottom: "1.75rem" }}>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "states"}
            className={`civiq-tab ${viewMode === "states" ? "active" : ""}`}
            onClick={() => setViewMode("states")}
          >
            State &amp; UT Rankings ({STATES_DATA.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "global"}
            className={`civiq-tab ${viewMode === "global" ? "active" : ""}`}
            onClick={() => setViewMode("global")}
          >
            Global Benchmarks ({rankings.length})
          </button>
        </div>

        {viewMode === "states" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {/* Top Performers */}
            <div className="stat-grid">
              <StatCard
                icon={<TrendUpIcon size={20} />}
                value={topEconomy?.name}
                label={`Top Economy (FY 2023–24): ₹${topEconomy?.gdpLakhCr}L Cr GSDP`}
                meta="#1 GSDP"
                tone="red"
              />
              <StatCard
                icon={<AwardIcon size={20} />}
                value={topLiteracy?.name}
                label={`Top Literacy (PLFS 2023–24): ${topLiteracy?.literacy}%`}
                meta="#1 Literacy"
                tone="gold"
              />
              <StatCard
                icon={<ShieldIcon size={20} />}
                value={topInstBirths?.name}
                label={`Institutional Births (NFHS-5): ${topInstBirths?.instBirths}%`}
                meta="#1 NFHS-5"
                tone="green"
              />
              <StatCard
                icon={<GlobeIcon size={20} />}
                value={lowestImr?.name}
                label={`Lowest IMR (SRS 2021): ${lowestImr?.imr2021} / 1,000 births`}
                meta="Lowest IMR"
                tone="navy"
              />
            </div>

            {/* Filter & Metric Selector Bar */}
            <div
              className="civiq-card"
              style={{
                padding: "1.1rem 1.25rem",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                {STATE_SORT_KEYS.map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => setStateMetric(k.id)}
                    className={`pill-tab ${stateMetric === k.id ? "pill-tab-active" : ""}`}
                  >
                    {k.label}
                  </button>
                ))}
              </div>

              <div style={{ position: "relative", minWidth: 230, flex: "0 1 280px" }}>
                <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
                  <SearchIcon size={15} />
                </span>
                <input
                  type="text"
                  className="civiq-input"
                  style={{ paddingLeft: "2.1rem", fontSize: "0.86rem" }}
                  placeholder="Search state or capital..."
                  value={stateSearch}
                  onChange={(e) => setStateSearch(e.target.value)}
                />
              </div>
            </div>

            {/* State & UT Leaderboard Table */}
            <div>
              <SectionHeading
                kicker="State & UT Leaderboard"
                title="Multi-Indicator State Comparison"
                description={`Sorted by ${STATE_SORT_KEYS.find((k) => k.id === stateMetric)?.label}.`}
              />

              <div className="civiq-table-wrap">
                <table className="civiq-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>State / UT</th>
                      <th>GSDP (FY 2023–24)</th>
                      <th>Literacy (PLFS 2023–24)</th>
                      <th>2026 Proj. Pop.</th>
                      <th>Census 2011</th>
                      <th>Inst. Births (NFHS-5)</th>
                      <th>IMR (SRS 2021)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedStates.map((st, idx) => {
                      const valMissing = st[stateMetric] === null || st[stateMetric] === undefined;
                      return (
                        <tr key={st.id} style={{ background: !valMissing && idx === 0 ? "var(--civiq-red-soft)" : undefined }}>
                          <td>
                            <strong style={{ color: !valMissing && idx < 3 ? "var(--civiq-red)" : "var(--civiq-charcoal)" }}>
                              {valMissing ? "N/A" : `#${idx + 1}`}
                            </strong>
                          </td>
                          <td>
                            <strong style={{ color: "var(--civiq-charcoal)" }}>{st.name}</strong>
                            <div style={{ fontSize: "0.74rem", color: "var(--civiq-text-muted)" }}>{st.capital}</div>
                          </td>
                          <td>
                            <strong>
                              {st.gdpLakhCr !== null ? `₹${st.gdpLakhCr} L Cr` : "Unavailable"}
                            </strong>
                          </td>
                          <td>{st.literacy}%</td>
                          <td>{st.pop2026 ? `${(st.pop2026 / 1e6).toFixed(2)}M` : "Unavailable"}</td>
                          <td>{st.pop2011 ? `${(st.pop2011 / 1e6).toFixed(2)}M` : "Unavailable"}</td>
                          <td>{st.instBirths}%</td>
                          <td>{st.imr2021 !== null ? `${st.imr2021}` : "Unavailable"}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div>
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
                  <strong style={{ fontSize: "0.95rem", color: "var(--civiq-charcoal)" }}>Select Global Index Category</strong>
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
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023/24</option>
                  </select>
                </div>
              </div>

              <div className="pill-tabs">
                {RANKING_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`pill-tab ${selectedCategory === cat ? "pill-tab-active" : ""}`}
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
                  <h2 className="civiq-h2" style={{ fontSize: "1.5rem", marginBottom: "0.6rem" }}>
                    {activeEntry.indexName}
                  </h2>

                  <div style={{ display: "flex", alignItems: "baseline", gap: "0.85rem", margin: "1rem 0" }}>
                    <div style={{ fontSize: "2.6rem", fontWeight: 900, color: "var(--civiq-red)", lineHeight: 1 }}>
                      #{activeEntry.indiaRank}
                    </div>
                    <div style={{ fontSize: "0.95rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>
                      out of {activeEntry.totalCountries} evaluated countries &bull; Score/Metric:{" "}
                      <strong style={{ color: "var(--civiq-charcoal)" }}>{activeEntry.score}</strong>
                    </div>
                  </div>
                </div>

                <div className="civiq-card-cream" style={{ padding: "1rem" }}>
                  <div style={{ fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: "var(--civiq-charcoal)", marginBottom: "0.3rem" }}>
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
                  color="#D7141E"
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
                        <td><strong style={{ color: isIndia ? "var(--civiq-red)" : "var(--civiq-charcoal)" }}>#{peer.rank}</strong></td>
                        <td><strong style={{ color: "var(--civiq-charcoal)" }}>{peer.country}</strong></td>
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
                  <strong style={{ display: "block", fontSize: "0.95rem", color: "var(--civiq-charcoal)", margin: "0.25rem 0" }}>
                    {item.indexName}
                  </strong>
                  <span style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)" }}>{item.source}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
