"use client";

import React, { useMemo, useState } from "react";
import { PageHeader } from "@/components/UI";
import { MapPinIcon, SearchIcon } from "@/components/Icons";
import { STATES_DATA } from "@/data/statesData";

const METRIC_FILTERS = [
  { id: "development", label: "Development" },
  { id: "gdp", label: "GDP" },
  { id: "population", label: "Population" },
  { id: "literacy", label: "Literacy" },
  { id: "healthcare", label: "Healthcare" },
];

const PARTY_FILTERS = ["All", "BJP", "INC", "AAP", "Regional / Coalition"];

function matchesPartyFilter(partyStr, filter) {
  if (filter === "All") return true;
  if (filter === "BJP") return partyStr.includes("BJP");
  if (filter === "INC") return partyStr.includes("INC");
  if (filter === "AAP") return partyStr.includes("AAP");
  return !partyStr.includes("BJP") && !partyStr.includes("INC") && !partyStr.includes("AAP");
}

function getStateFill(state, metric, isSelected, matchesParty) {
  if (isSelected) return "#A80F19";
  if (!matchesParty) return "#E8DED2";

  if (metric === "gdp") {
    if (state.gdpLakhCr >= 24) return "#8A0B14";
    if (state.gdpLakhCr >= 14) return "#C5443C";
    if (state.gdpLakhCr >= 6) return "#DF9665";
    return "#F3D9C0";
  }
  if (metric === "population") {
    if (state.populationM >= 100) return "#171717";
    if (state.populationM >= 60) return "#4A433D";
    if (state.populationM >= 25) return "#8B7E72";
    return "#D2C5B7";
  }
  if (metric === "literacy") {
    if (state.literacy >= 88) return "#157F3D";
    if (state.literacy >= 80) return "#4DA46A";
    if (state.literacy >= 75) return "#95C9A5";
    return "#D5EAD9";
  }
  if (metric === "healthcare") {
    if (state.healthIndex >= 82) return "#B06D0E";
    if (state.healthIndex >= 76) return "#D69A24";
    if (state.healthIndex >= 70) return "#E7BE6A";
    return "#F6E2B3";
  }
  // development default
  if (state.developmentScore >= 84) return "#A80F19";
  if (state.developmentScore >= 77) return "#D69A24";
  if (state.developmentScore >= 71) return "#E6BC65";
  return "#FBF1D9";
}

export default function IndiaMapView() {
  const [selectedId, setSelectedId] = useState("MH");
  const [hoveredId, setHoveredId] = useState(null);
  const [metric, setMetric] = useState("development");
  const [partyFilter, setPartyFilter] = useState("All");
  const [stateSearch, setStateSearch] = useState("");

  const selectedState = useMemo(
    () => STATES_DATA.find((s) => s.id === selectedId) || STATES_DATA[0],
    [selectedId]
  );

  const filteredList = useMemo(() => {
    const q = stateSearch.trim().toLowerCase();
    return STATES_DATA.filter((s) => {
      const pMatch = matchesPartyFilter(s.party, partyFilter);
      const qMatch = !q || s.name.toLowerCase().includes(q) || s.capital.toLowerCase().includes(q);
      return pMatch && qMatch;
    });
  }, [partyFilter, stateSearch]);

  const hoveredState = STATES_DATA.find((s) => s.id === hoveredId);

  return (
    <div>
      <PageHeader
        kicker="Regional Civic Intelligence"
        title="Interactive Map of India"
        description="Select any state or union territory on the map to inspect governance leadership, economy, literacy, healthcare, education, crime index, and legislative seats."
        badge={
          <span className="illustrative-note">
            Schematic interactive SVG map &bull; Illustrative state indicators for demonstration
          </span>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
        {/* Filter Controls */}
        <div
          className="civiq-card"
          style={{
            marginBottom: "1.75rem",
            padding: "1rem 1.25rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.65rem" }}>
            <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>
              Map Layer:
            </span>
            <div className="civiq-tabs">
              {METRIC_FILTERS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`civiq-tab ${metric === m.id ? "active" : ""}`}
                  onClick={() => setMetric(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.65rem" }}>
            <label htmlFor="party-filter" style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>
              Political Party:
            </label>
            <select
              id="party-filter"
              className="civiq-select"
              style={{ width: "auto", minWidth: 185 }}
              value={partyFilter}
              onChange={(e) => setPartyFilter(e.target.value)}
            >
              {PARTY_FILTERS.map((pf) => (
                <option key={pf} value={pf}>
                  {pf}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Main Map + State Info Drawer */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: "1.75rem", alignItems: "start" }}>
          {/* Interactive SVG Map Panel */}
          <div className="civiq-card" style={{ position: "relative", padding: "1.25rem", background: "linear-gradient(180deg, #FFFFFF 0%, #FFF9F1 100%)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
              <div>
                <h2 className="civiq-h3">Click Any State to Inspect</h2>
                <span style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)" }}>
                  Highlighted layer: <strong style={{ color: "var(--civiq-red)", textTransform: "capitalize" }}>{metric}</strong>
                </span>
              </div>
              {hoveredState && (
                <span className="civiq-badge civiq-badge-gold">
                  {hoveredState.name}
                </span>
              )}
            </div>

            <svg viewBox="40 20 570 620" style={{ width: "100%", height: "auto", maxHeight: 580, display: "block" }} role="img" aria-label="Interactive Map of India">
              {/* Subtle ocean/compass frame */}
              <circle cx="520" cy="540" r="36" fill="none" stroke="#E8DED2" strokeDasharray="3 3" />
              <text x="520" y="544" textAnchor="middle" fontSize="11" fontWeight="700" fill="#71685F">
                INDIA
              </text>

              {STATES_DATA.map((st) => {
                const isSelected = st.id === selectedState.id;
                const isHovered = st.id === hoveredId;
                const pMatch = matchesPartyFilter(st.party, partyFilter);
                const fill = getStateFill(st, metric, isSelected, pMatch);
                const darkFill =
                  isSelected ||
                  ["#A80F19", "#8A0B14", "#171717", "#4A433D", "#157F3D", "#B06D0E"].includes(fill);

                return (
                  <g
                    key={st.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => setSelectedId(st.id)}
                    onMouseEnter={() => setHoveredId(st.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <path
                      d={st.path}
                      fill={fill}
                      stroke={isSelected ? "#171717" : "#FFF9F1"}
                      strokeWidth={isSelected ? "2.6" : isHovered ? "2.2" : "1.4"}
                      opacity={isHovered && !isSelected ? 0.88 : 1}
                      style={{ transition: "fill 0.2s ease, stroke-width 0.15s ease" }}
                    />
                    <text
                      x={st.x}
                      y={st.y}
                      textAnchor="middle"
                      fontSize={st.r <= 10 ? "8" : "9.5"}
                      fontWeight="800"
                      fill={darkFill ? "#FFFFFF" : "#171717"}
                      pointerEvents="none"
                    >
                      {st.id}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Quick State Jump Bar */}
            <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid var(--civiq-border)" }}>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.6rem" }}>
                <div style={{ position: "relative", flex: 1 }}>
                  <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
                    <SearchIcon size={14} />
                  </span>
                  <input
                    type="text"
                    className="civiq-input"
                    style={{ paddingLeft: "2rem", fontSize: "0.84rem" }}
                    placeholder="Quick search state or capital..."
                    value={stateSearch}
                    onChange={(e) => setStateSearch(e.target.value)}
                  />
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", maxHeight: 110, overflowY: "auto" }}>
                {filteredList.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedId(st.id)}
                    className={`civiq-badge ${st.id === selectedState.id ? "civiq-badge-red" : "civiq-badge-muted"}`}
                    style={{ cursor: "pointer", fontSize: "0.73rem" }}
                  >
                    {st.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* State Information Drawer */}
          <aside className="civiq-card" style={{ borderTop: "4px solid var(--civiq-red)", position: "sticky", top: 92 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", marginBottom: "1rem" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.76rem", fontWeight: 800, textTransform: "uppercase", color: "var(--civiq-red)", marginBottom: "0.25rem" }}>
                  <MapPinIcon size={14} />
                  <span>State Information Drawer</span>
                </div>
                <h2 className="civiq-h2" style={{ fontSize: "1.65rem" }}>{selectedState.name}</h2>
                <div style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)" }}>
                  Capital: <strong style={{ color: "var(--civiq-navy)" }}>{selectedState.capital}</strong>
                </div>
              </div>
              <span className="civiq-badge civiq-badge-navy">{selectedState.party}</span>
            </div>

            {/* Leadership */}
            <div className="grid-2" style={{ gap: "0.75rem", marginBottom: "1.1rem" }}>
              <div className="civiq-card-cream" style={{ padding: "0.85rem" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", color: "var(--civiq-text-muted)" }}>Chief Minister</div>
                <strong style={{ fontSize: "0.94rem", color: "var(--civiq-navy)" }}>{selectedState.cm}</strong>
              </div>
              <div className="civiq-card-cream" style={{ padding: "0.85rem" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", color: "var(--civiq-text-muted)" }}>Governor / Lt. Gov.</div>
                <strong style={{ fontSize: "0.94rem", color: "var(--civiq-navy)" }}>{selectedState.governor}</strong>
              </div>
            </div>

            {/* Core Indicators */}
            <div className="grid-2" style={{ gap: "0.75rem", marginBottom: "1.25rem" }}>
              <div style={{ padding: "0.85rem", borderRadius: 10, border: "1px solid var(--civiq-border)" }}>
                <div style={{ fontSize: "0.73rem", color: "var(--civiq-text-muted)", fontWeight: 700 }}>Population (Est.)</div>
                <strong style={{ fontSize: "1.18rem", color: "var(--civiq-navy)" }}>{selectedState.populationM} Million</strong>
              </div>
              <div style={{ padding: "0.85rem", borderRadius: 10, border: "1px solid var(--civiq-border)" }}>
                <div style={{ fontSize: "0.73rem", color: "var(--civiq-text-muted)", fontWeight: 700 }}>State GDP (GSDP)</div>
                <strong style={{ fontSize: "1.18rem", color: "var(--civiq-red)" }}>₹ {selectedState.gdpLakhCr} Lakh Cr</strong>
              </div>
              <div style={{ padding: "0.85rem", borderRadius: 10, border: "1px solid var(--civiq-border)" }}>
                <div style={{ fontSize: "0.73rem", color: "var(--civiq-text-muted)", fontWeight: 700 }}>Literacy Rate</div>
                <strong style={{ fontSize: "1.18rem", color: "var(--civiq-navy)" }}>{selectedState.literacy}%</strong>
              </div>
              <div style={{ padding: "0.85rem", borderRadius: 10, border: "1px solid var(--civiq-border)" }}>
                <div style={{ fontSize: "0.73rem", color: "var(--civiq-text-muted)", fontWeight: 700 }}>Crime Rate Index (Mock)</div>
                <strong style={{ fontSize: "1.18rem", color: "var(--civiq-navy)" }}>{selectedState.crimeRate}%</strong>
              </div>
            </div>

            {/* Healthcare, Education, Development Bars */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.25rem" }}>
              {[
                { label: "Healthcare Index", val: selectedState.healthIndex, color: "#157F3D" },
                { label: "Education Index", val: selectedState.eduIndex, color: "#D69A24" },
                { label: "Composite Development Score", val: selectedState.developmentScore, color: "#A80F19" },
              ].map((bar) => (
                <div key={bar.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: "0.25rem" }}>
                    <span style={{ fontWeight: 600 }}>{bar.label}</span>
                    <strong>{bar.val} / 100</strong>
                  </div>
                  <div style={{ height: 8, borderRadius: 999, background: "#EFE9E0", overflow: "hidden" }}>
                    <div style={{ width: `${bar.val}%`, height: "100%", background: bar.color, transition: "width 0.3s ease" }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Legislative Seats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", paddingTop: "1rem", borderTop: "1px solid var(--civiq-border)" }}>
              <div style={{ textAlign: "center", padding: "0.8rem", borderRadius: 10, background: "var(--civiq-navy-soft)" }}>
                <div style={{ fontSize: "1.35rem", fontWeight: 900, color: "var(--civiq-navy)" }}>{selectedState.lokSabhaSeats}</div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>Lok Sabha Seats</div>
              </div>
              <div style={{ textAlign: "center", padding: "0.8rem", borderRadius: 10, background: "var(--civiq-gold-soft)" }}>
                <div style={{ fontSize: "1.35rem", fontWeight: 900, color: "#8A6405" }}>{selectedState.assemblySeats}</div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>Assembly Seats</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
