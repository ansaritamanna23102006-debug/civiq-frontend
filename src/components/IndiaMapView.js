"use client";

import React, { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/UI";
import { MapPinIcon, SearchIcon } from "@/components/Icons";
import IndiaSvgMap from "@/components/IndiaSvgMap";
import { STATES_DATA } from "@/data/statesData";
import { fetchVerifiedMapStates } from "@/services/mapService";

const METRIC_FILTERS = [
  { id: "literacy", label: "Literacy (PLFS 2023–24)", year: "2023–24" },
  { id: "gsdp", label: "GSDP (FY 2023–24)", year: "2023–24" },
  { id: "pop2026", label: "Projected Pop. (2026)", year: "2026 Proj." },
  { id: "pop2011", label: "Census Pop. (2011)", year: "2011 Census" },
  { id: "instBirths", label: "Institutional Births", year: "NFHS-5 (2019–21)" },
  { id: "imr", label: "IMR (SRS 2021)", year: "2021" },
];

const PARTY_FILTERS = ["All", "BJP", "INC", "AAP", "Regional / Coalition", "No Assembly UT"];

function matchesPartyFilter(st, filter) {
  if (filter === "All") return true;
  if (filter === "No Assembly UT") return !st.hasLegislature;
  const partyStr = st.party || "";
  if (!st.hasLegislature) return false;
  if (filter === "BJP") return partyStr.includes("BJP");
  if (filter === "INC") return partyStr.includes("INC");
  if (filter === "AAP") return partyStr.includes("AAP");
  return !partyStr.includes("BJP") && !partyStr.includes("INC") && !partyStr.includes("AAP");
}

function getStateFill(state, metric, isSelected, matchesParty) {
<<<<<<< Updated upstream
  // Reserve Civic Red (#D7141E) exclusively for the actively selected state
  if (isSelected) return "#D7141E";
=======
  // Reserve Civic Red (#A80F19) exclusively for the actively selected State or UT
  if (isSelected) return "#A80F19";
>>>>>>> Stashed changes
  if (!matchesParty) return "#E8DED2";

  if (metric === "gsdp") {
    if (state.gdpLakhCr === null || state.gdpLakhCr === undefined) return "#EAE4DC";
    if (state.gdpLakhCr >= 24) return "#9E6322";
    if (state.gdpLakhCr >= 14) return "#C68B45";
    if (state.gdpLakhCr >= 5) return "#E2B984";
    return "#F5E4CC";
  }
  if (metric === "pop2026") {
    const m = (state.pop2026 || 0) / 1e6;
    if (m >= 100) return "#4A433D";
    if (m >= 60) return "#756B61";
    if (m >= 25) return "#A99E92";
    return "#E2DAD0";
  }
  if (metric === "pop2011") {
    const m = (state.pop2011 || 0) / 1e6;
    if (m >= 90) return "#4A433D";
    if (m >= 50) return "#756B61";
    if (m >= 20) return "#A99E92";
    return "#E2DAD0";
  }
  if (metric === "instBirths") {
    if (state.instBirths === null || state.instBirths === undefined) return "#EAE4DC";
    if (state.instBirths >= 95) return "#1B6E3A";
    if (state.instBirths >= 88) return "#4E9E6B";
    if (state.instBirths >= 78) return "#95C9A5";
    return "#DCEEE1";
  }
<<<<<<< Updated upstream
  if (metric === "healthcare") {
    if (state.healthIndex >= 82) return "#9E640C";
    if (state.healthIndex >= 76) return "#E0A526";
    if (state.healthIndex >= 70) return "#E7BE6A";
    return "#F6E4BA";
  }
  // development default: warm ivory-gold ramp (no red on unselected states)
  if (state.developmentScore >= 76) return "#B87A14";
  if (state.developmentScore >= 72) return "#E0A526";
  if (state.developmentScore >= 66) return "#E9C474";
  return "#FBF1D9";
}

const DARK_FILLS = new Set(["#D7141E", "#9E6322", "#4A433D", "#756B61", "#1B6E3A", "#9E640C", "#B87A14"]);
=======
  if (metric === "imr") {
    if (state.imr2021 === null || state.imr2021 === undefined) return "#EAE4DC";
    if (state.imr2021 <= 15) return "#1B6E3A";
    if (state.imr2021 <= 24) return "#95C9A5";
    if (state.imr2021 <= 32) return "#E7BE6A";
    return "#9E6322";
  }
  // default literacy layer (PLFS 2023–24, Age 7+)
  if (state.literacy >= 90) return "#1B6E3A";
  if (state.literacy >= 84) return "#4E9E6B";
  if (state.literacy >= 78) return "#D69A24";
  return "#F6E4BA";
}

const DARK_FILLS = new Set(["#A80F19", "#9E6322", "#4A433D", "#756B61", "#1B6E3A", "#4E9E6B"]);

function StatusPill({ status }) {
  const map = {
    VERIFIED: { bg: "#E7F5EC", color: "#157F3D", border: "#B7DFC5", label: "VERIFIED" },
    HISTORICAL: { bg: "#FBF1D9", color: "#8A6405", border: "#E9D195", label: "HISTORICAL" },
    ESTIMATE: { bg: "#EFE8DC", color: "#5D5247", border: "#D7CABB", label: "ESTIMATE" },
    UNAVAILABLE: { bg: "#F4EFE8", color: "#71685F", border: "#DFD7CD", label: "UNAVAILABLE" },
    "NEEDS REVIEW": { bg: "#F9E9E7", color: "#A80F19", border: "#E8B7B4", label: "NEEDS REVIEW" },
  };
  const cfg = map[status] || map.UNAVAILABLE;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "0.14rem 0.45rem",
        borderRadius: 999,
        fontSize: "0.64rem",
        fontWeight: 800,
        letterSpacing: "0.04em",
        background: cfg.bg,
        color: cfg.color,
        border: `1px solid ${cfg.border}`,
      }}
    >
      {cfg.label}
    </span>
  );
}

function mergeBackendWithGeometry(baseList, apiJurisdictions) {
  if (!Array.isArray(apiJurisdictions) || apiJurisdictions.length === 0) return baseList;
  const byId = new Map(apiJurisdictions.map((j) => [j.stateId, j]));
  return baseList.map((st) => {
    const live = byId.get(st.id);
    if (!live) return st;
    const gsdpCr = live.economyGsdp2023_24?.value ?? null;
    return {
      ...st,
      name: live.stateName || st.name,
      capital: live.capital || st.capital,
      areaSqKm: live.areaSqKm ?? st.areaSqKm,
      areaNotes: live.areaNotes || st.areaNotes,
      hasLegislature: live.hasLegislature,
      lokSabhaSeats: live.lokSabhaSeats,
      assemblySeats: live.assemblySeats,
      cm: live.governance?.chiefMinister ?? null,
      cmStatus: live.governance?.cmStatus,
      party: live.governance?.party ?? null,
      assumedOffice: live.governance?.assumedOffice || "",
      executiveHeadTitle: live.governance?.executiveHeadTitle,
      executiveHeadName: live.governance?.executiveHeadName,
      executiveHeadAssumed: live.governance?.executiveHeadAssumed || "",
      governor: `${live.governance?.executiveHeadName} (${live.governance?.executiveHeadTitle})`,
      governance: live.governance,
      pop2011: live.populationCensus2011?.value ?? st.pop2011,
      pop2026: live.populationProjection2026?.value ?? st.pop2026,
      gdpCrore2023_24: gsdpCr,
      gdpLakhCr: gsdpCr !== null ? Number((gsdpCr / 100000).toFixed(2)) : st.gdpLakhCr,
      literacy: live.literacyPlfs2023_24?.value ?? st.literacy,
      nitiHealthR4Score: live.healthcareNitiRound4?.value ?? null,
      nitiHealthR4Group: live.healthcareNitiRound4?.peerGroup || "",
      nitiHealthR4Rank: live.healthcareNitiRound4?.peerRank ?? null,
      imr2021: live.healthcareImrSrs2021?.value ?? null,
      mmr: live.healthcareMmr?.value ?? null,
      instBirths: live.healthcareInstitutionalBirths?.value ?? st.instBirths,
      immunization: live.healthcareImmunization?.value ?? st.immunization,
      populationCensus2011: live.populationCensus2011 || st.populationCensus2011,
      populationProjection2026: live.populationProjection2026 || st.populationProjection2026,
      healthcareNitiRound4: live.healthcareNitiRound4 || st.healthcareNitiRound4,
      healthcareImrSrs2021: live.healthcareImrSrs2021 || st.healthcareImrSrs2021,
      healthcareMmr: live.healthcareMmr || st.healthcareMmr,
      healthcareInstitutionalBirths: live.healthcareInstitutionalBirths || st.healthcareInstitutionalBirths,
      healthcareImmunization: live.healthcareImmunization || st.healthcareImmunization,
      economyGsdp2023_24: live.economyGsdp2023_24 || st.economyGsdp2023_24,
      literacyPlfs2023_24: live.literacyPlfs2023_24 || st.literacyPlfs2023_24,
      historicalObservations: live.historicalObservations || st.historicalObservations,
      auditCorrections: live.auditCorrections || st.auditCorrections,
      lastVerifiedAt: live.lastVerifiedAt || st.lastVerifiedAt,
    };
  });
}
>>>>>>> Stashed changes

export default function IndiaMapView() {
  const [statesList, setStatesList] = useState(STATES_DATA);
  const [dataSourceStorage, setDataSourceStorage] = useState("verified_baseline");
  const [selectedId, setSelectedId] = useState("MH");
  const [hoveredId, setHoveredId] = useState(null);
  const [metric, setMetric] = useState("literacy");
  const [partyFilter, setPartyFilter] = useState("All");
  const [stateSearch, setStateSearch] = useState("");
  const [showAuditHistory, setShowAuditHistory] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    fetchVerifiedMapStates({}, { signal: ctrl.signal })
      .then((res) => {
        if (Array.isArray(res?.jurisdictions) && res.jurisdictions.length === 36) {
          setStatesList(mergeBackendWithGeometry(STATES_DATA, res.jurisdictions));
          if (res.storage) setDataSourceStorage(res.storage);
        }
      })
      .catch(() => {
        // Offline/sandbox build keeps verified 36-jurisdiction catalog intact
      });
    return () => ctrl.abort();
  }, []);

  const selectedState = useMemo(
    () => statesList.find((s) => s.id === selectedId) || statesList[0],
    [selectedId, statesList]
  );

  const filteredList = useMemo(() => {
    const q = stateSearch.trim().toLowerCase();
    return statesList.filter((s) => {
      const pMatch = matchesPartyFilter(s, partyFilter);
      const qMatch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.capital.toLowerCase().includes(q) ||
        (s.cm || "").toLowerCase().includes(q);
      return pMatch && qMatch;
    });
  }, [partyFilter, stateSearch, statesList]);

  const hoveredState = statesList.find((s) => s.id === hoveredId);
  const activeLayerMeta = METRIC_FILTERS.find((m) => m.id === metric) || METRIC_FILTERS[0];

  const uniqueSources = useMemo(() => {
    const items = [
      selectedState.governance && {
        label: "Constitutional Leadership",
        name: selectedState.governance.sourceName,
        url: selectedState.governance.sourceUrl,
        year: selectedState.governance.lastVerifiedAt,
      },
      selectedState.populationCensus2011 && {
        label: "Census Population",
        name: selectedState.populationCensus2011.sourceName,
        url: selectedState.populationCensus2011.sourceUrl,
        year: selectedState.populationCensus2011.dataYear,
      },
      selectedState.populationProjection2026 && {
        label: "Population Projections",
        name: selectedState.populationProjection2026.sourceName,
        url: selectedState.populationProjection2026.sourceUrl,
        year: selectedState.populationProjection2026.dataYear,
      },
      selectedState.healthcareNitiRound4 && {
        label: "Health Index (Round IV)",
        name: selectedState.healthcareNitiRound4.sourceName,
        url: selectedState.healthcareNitiRound4.sourceUrl,
        year: selectedState.healthcareNitiRound4.dataYear,
      },
      selectedState.healthcareImrSrs2021 && {
        label: "Infant Mortality Rate (SRS)",
        name: selectedState.healthcareImrSrs2021.sourceName,
        url: selectedState.healthcareImrSrs2021.sourceUrl,
        year: selectedState.healthcareImrSrs2021.dataYear,
      },
      selectedState.healthcareInstitutionalBirths && {
        label: "NFHS-5 Survey Metrics",
        name: selectedState.healthcareInstitutionalBirths.sourceName,
        url: selectedState.healthcareInstitutionalBirths.sourceUrl,
        year: selectedState.healthcareInstitutionalBirths.dataYear,
      },
      selectedState.economyGsdp2023_24 && {
        label: "State GSDP (Current Prices)",
        name: selectedState.economyGsdp2023_24.sourceName,
        url: selectedState.economyGsdp2023_24.sourceUrl,
        year: selectedState.economyGsdp2023_24.dataYear,
      },
      selectedState.literacyPlfs2023_24 && {
        label: "Literacy (PLFS Age 7+)",
        name: selectedState.literacyPlfs2023_24.sourceName,
        url: selectedState.literacyPlfs2023_24.sourceUrl,
        year: selectedState.literacyPlfs2023_24.dataYear,
      },
    ];
    return items.filter(Boolean);
  }, [selectedState]);

  return (
    <div>
      <PageHeader
        kicker="Regional Civic Intelligence • Audited 2026-12-18"
        title="Interactive Map of India"
        description="Explore all 28 Indian States and 8 Union Territories with verified constitutional leadership, separated Census 2011 vs 2026 population projections, disaggregated official healthcare metrics, PLFS literacy, and MoSPI GSDP."
        actions={
          <span
            style={{
              fontSize: "0.74rem",
              fontWeight: 700,
              color: "#5D5247",
              background: "#FFFDF8",
              border: "1px solid var(--civiq-border)",
              padding: "0.38rem 0.7rem",
              borderRadius: 999,
            }}
          >
            36 / 36 Jurisdictions • 543 Lok Sabha Seats ({dataSourceStorage === "mongodb" ? "MongoDB" : "API Verified"})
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
            <div className="civiq-tabs" style={{ flexWrap: "wrap" }}>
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
              Governance Filter:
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

        {/* Main Map + State/UT Info Drawer */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))", gap: "1.75rem", alignItems: "start" }}>
          {/* Interactive SVG Map Panel */}
          <div className="civiq-card" style={{ position: "relative", padding: "1.25rem", background: "linear-gradient(180deg, #FFFFFF 0%, #FFF9F1 100%)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem", gap: "0.75rem", flexWrap: "wrap" }}>
              <div>
                <h2 className="civiq-h3">Select Any State or Union Territory</h2>
                <span style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)" }}>
                  Layer: <strong style={{ color: "var(--civiq-red)" }}>{activeLayerMeta.label}</strong> &bull; Grey areas denote unavailable official series (never 0).
                </span>
              </div>
              {hoveredState && (
                <span className="civiq-badge civiq-badge-gold">
                  {hoveredState.name}
                </span>
              )}
            </div>

            <IndiaSvgMap
              states={statesList}
              selectedId={selectedState.id}
              hoveredId={hoveredId}
              onSelect={setSelectedId}
              onHover={setHoveredId}
              maxHeight={620}
              isDimmed={(st) => !matchesPartyFilter(st, partyFilter)}
              getFill={(st, { isSelected }) =>
                getStateFill(st, metric, isSelected, matchesPartyFilter(st, partyFilter))
              }
              isDarkFill={(fill, _st, { isSelected }) => isSelected || DARK_FILLS.has(fill)}
            />

            {/* Quick State / UT Jump Bar (all 36) */}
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
                    placeholder="Quick search any of 28 States or 8 UTs..."
                    value={stateSearch}
                    onChange={(e) => setStateSearch(e.target.value)}
                  />
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", maxHeight: 136, overflowY: "auto" }}>
                {filteredList.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedId(st.id)}
                    className={`civiq-badge ${st.id === selectedState.id ? "civiq-badge-red" : "civiq-badge-muted"}`}
                    style={{ cursor: "pointer", fontSize: "0.72rem" }}
                  >
                    {st.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* State / UT Source-of-Truth Information Drawer */}
          <aside className="civiq-card" style={{ borderTop: "4px solid var(--civiq-red)", position: "sticky", top: 92 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", marginBottom: "1rem" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", color: "var(--civiq-red)", marginBottom: "0.25rem" }}>
                  <MapPinIcon size={14} />
                  <span>
                    {selectedState.jurisdictionType === "UNION_TERRITORY"
                      ? `Union Territory • ${selectedState.hasLegislature ? "Elected Legislature" : "Direct Union Administration"}`
                      : "Indian State"}
                  </span>
                </div>
                <h2 className="civiq-h2" style={{ fontSize: "1.6rem" }}>{selectedState.name}</h2>
                <div style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)" }}>
                  Capital: <strong style={{ color: "var(--civiq-charcoal)" }}>{selectedState.capital}</strong> &bull; Area:{" "}
                  <strong style={{ color: "var(--civiq-charcoal)" }}>
                    {selectedState.areaSqKm ? `${selectedState.areaSqKm.toLocaleString("en-IN")} sq km` : "Unavailable"}
                  </strong>
                </div>
              </div>
              <span className="civiq-badge civiq-badge-navy">
                {selectedState.party || "UT Admin"}
              </span>
            </div>

            {/* Constitutional Executive Leadership */}
            <div className="grid-2" style={{ gap: "0.75rem", marginBottom: "1.1rem" }}>
              <div className="civiq-card-cream" style={{ padding: "0.85rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.2rem" }}>
                  <span style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", color: "var(--civiq-text-muted)" }}>
                    Chief Minister
                  </span>
                  <StatusPill status={selectedState.governance?.verificationStatus || "VERIFIED"} />
                </div>
                {selectedState.hasLegislature && selectedState.cm ? (
                  <>
                    <strong style={{ fontSize: "0.95rem", color: "var(--civiq-charcoal)", display: "block" }}>
                      {selectedState.cm}
                    </strong>
                    {selectedState.assumedOffice && (
                      <span style={{ fontSize: "0.72rem", color: "var(--civiq-text-muted)" }}>
                        In office since {selectedState.assumedOffice}
                      </span>
                    )}
                  </>
                ) : (
                  <span style={{ fontSize: "0.84rem", fontWeight: 600, color: "#71685F" }}>
                    No Chief Minister (No Legislative Assembly)
                  </span>
                )}
              </div>

              <div className="civiq-card-cream" style={{ padding: "0.85rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.2rem" }}>
                  <span style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", color: "var(--civiq-text-muted)" }}>
                    {selectedState.executiveHeadTitle || "Governor / Lt. Gov."}
                  </span>
                  <StatusPill status={selectedState.governance?.verificationStatus || "VERIFIED"} />
                </div>
                <strong style={{ fontSize: "0.95rem", color: "var(--civiq-charcoal)", display: "block" }}>
                  {selectedState.executiveHeadName}
                </strong>
                {selectedState.executiveHeadAssumed && (
                  <span style={{ fontSize: "0.72rem", color: "var(--civiq-text-muted)" }}>
                    Appointed {selectedState.executiveHeadAssumed}
                  </span>
                )}
              </div>
            </div>

            {selectedState.governance?.auditNotes && (
              <div
                style={{
                  fontSize: "0.76rem",
                  color: "#5D5247",
                  background: "#FBF1D9",
                  border: "1px solid #E9D195",
                  borderRadius: 8,
                  padding: "0.55rem 0.75rem",
                  marginBottom: "1rem",
                  lineHeight: 1.45,
                }}
              >
                <strong>Governance Note:</strong> {selectedState.governance.auditNotes}
              </div>
            )}

<<<<<<< Updated upstream
  {/* Healthcare, Education, Development Bars */ }
  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.25rem" }}>
    {[
      { label: "Healthcare Index", val: selectedState.healthIndex, color: "#157F3D" },
      { label: "Education Index", val: selectedState.eduIndex, color: "#E0A526" },
      { label: "SDG India Index 2023-24", val: selectedState.developmentScore, color: "#D7141E" },
    ].map((bar) => (
      <div key={bar.label}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: "0.25rem" }}>
          <span style={{ fontWeight: 600 }}>{bar.label}</span>
          <strong>{bar.val} / 100</strong>
=======
            {/* Strictly Separated Population Records */}
          <div style={{ marginBottom: "1.1rem" }}>
            <div style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", color: "var(--civiq-red)", marginBottom: "0.45rem" }}>
              Population (Census vs Official Projection)
            </div>
            <div className="grid-2" style={{ gap: "0.75rem" }}>
              <div style={{ padding: "0.8rem", borderRadius: 10, border: "1px solid var(--civiq-border)", background: "#FFFFFF" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.3rem", marginBottom: "0.2rem" }}>
                  <span style={{ fontSize: "0.71rem", color: "var(--civiq-text-muted)", fontWeight: 700 }}>
                    2026 Projection (MoHFW/NCP)
                  </span>
                  <StatusPill status={selectedState.populationProjection2026?.status || "ESTIMATE"} />
>>>>>>> Stashed changes
                </div>
                <strong style={{ fontSize: "1.02rem", color: "var(--civiq-charcoal)", display: "block" }}>
                  {selectedState.populationProjection2026?.displayValue || "Verified data currently unavailable."}
                </strong>
                <span style={{ fontSize: "0.69rem", color: "var(--civiq-text-muted)" }}>
                  Statistical projection, not headcount
                </span>
              </div>

              <div style={{ padding: "0.8rem", borderRadius: 10, border: "1px solid var(--civiq-border)", background: "#FFFFFF" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.3rem", marginBottom: "0.2rem" }}>
                  <span style={{ fontSize: "0.71rem", color: "var(--civiq-text-muted)", fontWeight: 700 }}>
                    Census 2011 (Final PCA)
                  </span>
                  <StatusPill status={selectedState.populationCensus2011?.status || "HISTORICAL"} />
                </div>
                <strong style={{ fontSize: "1.02rem", color: "var(--civiq-charcoal)", display: "block" }}>
                  {selectedState.populationCensus2011?.displayValue}
                </strong>
                <span style={{ fontSize: "0.69rem", color: "var(--civiq-text-muted)" }}>
                  Official ORGI enumeration (2011)
                </span>
              </div>
            </div>
          </div>

          {/* Economy & Education */}
          <div className="grid-2" style={{ gap: "0.75rem", marginBottom: "1.1rem" }}>
            <div style={{ padding: "0.8rem", borderRadius: 10, border: "1px solid var(--civiq-border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.3rem", marginBottom: "0.2rem" }}>
                <span style={{ fontSize: "0.71rem", color: "var(--civiq-text-muted)", fontWeight: 700 }}>
                  GSDP (Current Prices, FY 2023–24)
                </span>
                <StatusPill status={selectedState.economyGsdp2023_24?.status} />
              </div>
              <strong style={{ fontSize: "1rem", color: selectedState.gdpCrore2023_24 !== null ? "var(--civiq-red)" : "#71685F" }}>
                {selectedState.economyGsdp2023_24?.displayValue || "Verified data currently unavailable."}
              </strong>
            </div>

            <div style={{ padding: "0.8rem", borderRadius: 10, border: "1px solid var(--civiq-border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.3rem", marginBottom: "0.2rem" }}>
                <span style={{ fontSize: "0.71rem", color: "var(--civiq-text-muted)", fontWeight: 700 }}>
                  Literacy Age 7+ (PLFS 2023–24)
                </span>
                <StatusPill status={selectedState.literacyPlfs2023_24?.status || "VERIFIED"} />
              </div>
              <strong style={{ fontSize: "1.08rem", color: "var(--civiq-charcoal)" }}>
                {selectedState.literacy !== null && selectedState.literacy !== undefined
                  ? `${selectedState.literacy.toFixed(1)}%`
                  : "Verified data currently unavailable."}
              </strong>
            </div>
          </div>

          {/* Disaggregated Official Healthcare Indicators */}
          <div style={{ padding: "0.9rem", borderRadius: 10, border: "1px solid var(--civiq-border)", background: "#FFFDF9", marginBottom: "1.1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.65rem" }}>
              <span style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", color: "var(--civiq-red)" }}>
                Official Healthcare Indicators
              </span>
              <span style={{ fontSize: "0.7rem", color: "var(--civiq-text-muted)" }}>
                Disaggregated (No synthetic score)
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", fontSize: "0.82rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                <div>
                  <div style={{ fontWeight: 600 }}>NITI Health Index (Round IV, 2019–20)</div>
                  <div style={{ fontSize: "0.7rem", color: "var(--civiq-text-muted)" }}>
                    {selectedState.nitiHealthR4Group ? `Peer bracket: ${selectedState.nitiHealthR4Group}` : "Historical NITI / MoHFW edition"}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <StatusPill status={selectedState.healthcareNitiRound4?.status} />
                  <div style={{ fontWeight: 700, marginTop: 2 }}>
                    {selectedState.healthcareNitiRound4?.value !== null && selectedState.healthcareNitiRound4?.value !== undefined
                      ? `${selectedState.healthcareNitiRound4.value.toFixed(2)} / 100 (#${selectedState.nitiHealthR4Rank})`
                      : "Verified data currently unavailable."}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", borderTop: "1px solid #EFE9E0", paddingTop: "0.5rem" }}>
                <span>Infant Mortality Rate (SRS 2021)</span>
                <strong style={{ color: selectedState.imr2021 === null ? "#71685F" : "#171717" }}>
                  {selectedState.healthcareImrSrs2021?.displayValue || "Verified data currently unavailable."}
                </strong>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", borderTop: "1px solid #EFE9E0", paddingTop: "0.5rem" }}>
                <span>Maternal Mortality Ratio (SRS 2016–18)</span>
                <strong style={{ color: selectedState.mmr === null ? "#71685F" : "#171717" }}>
                  {selectedState.healthcareMmr?.displayValue || "Verified data currently unavailable."}
                </strong>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", borderTop: "1px solid #EFE9E0", paddingTop: "0.5rem" }}>
                <span>Institutional Births (NFHS-5, 2019–21)</span>
                <strong>{selectedState.instBirths !== null ? `${selectedState.instBirths.toFixed(1)}%` : "Verified data currently unavailable."}</strong>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", borderTop: "1px solid #EFE9E0", paddingTop: "0.5rem" }}>
                <span>Full Immunization 12–23m (NFHS-5, 2019–21)</span>
                <strong>{selectedState.immunization !== null ? `${selectedState.immunization.toFixed(1)}%` : "Verified data currently unavailable."}</strong>
              </div>
            </div>
          </div>

          {/* Legislative Seats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1rem" }}>
            <div style={{ textAlign: "center", padding: "0.75rem", borderRadius: 10, background: "var(--civiq-red-soft)" }}>
              <div style={{ fontSize: "1.3rem", fontWeight: 900, color: "var(--civiq-red)" }}>{selectedState.lokSabhaSeats}</div>
              <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>Lok Sabha Seats</div>
            </div>
            <div style={{ textAlign: "center", padding: "0.75rem", borderRadius: 10, background: "var(--civiq-gold-soft)" }}>
              <div style={{ fontSize: selectedState.hasLegislature ? "1.3rem" : "0.9rem", fontWeight: 900, color: "#8A6405" }}>
                {selectedState.hasLegislature ? selectedState.assemblySeats : "No Assembly"}
              </div>
              <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>Legislative Assembly</div>
            </div>
          </div>

          {/* Sources & Reporting Period Section */}
          <div style={{ borderTop: "1px solid var(--civiq-border)", paddingTop: "0.85rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.45rem" }}>
              <span style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", color: "var(--civiq-charcoal)" }}>
                Verified Sources &amp; Reporting Dates
              </span>
              <span style={{ fontSize: "0.7rem", color: "var(--civiq-text-muted)" }}>
                Verified: {selectedState.lastVerifiedAt || "2026-12-18"}
              </span>
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.3rem", fontSize: "0.73rem", color: "var(--civiq-text-muted)" }}>
              {uniqueSources.map((src) => (
                <li key={src.label}>
                  <strong>{src.label} ({src.year}):</strong>{" "}
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--civiq-red)", textDecoration: "underline" }}
                  >
                    {src.name}
                  </a>
                </li>
              ))}
            </ul>

            {(selectedState.historicalObservations?.length > 0 || selectedState.auditCorrections?.length > 0) && (
              <div style={{ marginTop: "0.65rem" }}>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() => setShowAuditHistory((p) => !p)}
                >
                  {showAuditHistory ? "Hide Historical & Audit Trail" : "Show Historical & Audit Trail"}
                </button>
                {showAuditHistory && (
                  <div style={{ marginTop: "0.6rem", padding: "0.65rem", borderRadius: 8, background: "#FFF9F1", border: "1px solid var(--civiq-border)", fontSize: "0.74rem" }}>
                    {selectedState.auditCorrections?.length > 0 && (
                      <div style={{ marginBottom: "0.5rem" }}>
                        <strong style={{ color: "var(--civiq-red)", display: "block", marginBottom: "0.2rem" }}>Audit Corrections Applied:</strong>
                        <ul style={{ paddingLeft: "1.1rem" }}>
                          {selectedState.auditCorrections.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {selectedState.historicalObservations?.length > 0 && (
                      <div>
                        <strong style={{ color: "var(--civiq-charcoal)", display: "block", marginBottom: "0.2rem" }}>Preserved Historical Series:</strong>
                        <ul style={{ paddingLeft: "1.1rem" }}>
                          {selectedState.historicalObservations.map((h, i) => (
                            <li key={`${h.indicatorKey}-${i}`}>
                              {h.indicatorName} ({h.dataYear}): <strong>{h.value} {h.unit}</strong> [{h.status}]
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>
      </div>
    </div >
  );
}
