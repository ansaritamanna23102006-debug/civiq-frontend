"use client";

import React, { useMemo, useState } from "react";
import IndiaSvgMap from "@/components/IndiaSvgMap";
import { STATES_DATA } from "@/data/statesData";
import {
  MAP_EVOLUTION_PERIODS,
  POLITICAL_ERAS,
  PRIME_MINISTERS,
  STATE_FORMATION_LIST,
} from "@/data/historyData";
import { ArchivalPhotoCard, SourceReferenceSection } from "./HistoryShared";

export function PoliticalDemocracySection() {
  const [selectedEraId, setSelectedEraId] = useState("all");
  const [selectedPmId, setSelectedPmId] = useState(PRIME_MINISTERS[0].id);

  const visiblePMs = useMemo(() => {
    if (selectedEraId === "all") return PRIME_MINISTERS;
    const era = POLITICAL_ERAS.find((e) => e.id === selectedEraId);
    if (!era) return PRIME_MINISTERS;
    return PRIME_MINISTERS.filter((pm) => pm.eraPeriod === era.range);
  }, [selectedEraId]);

  const activePm = PRIME_MINISTERS.find((p) => p.id === selectedPmId) || visiblePMs[0] || PRIME_MINISTERS[0];

  return (
    <section id="political-history" className="hist-section">
      <div className="hist-sec-heading">
        <div>
          <div className="civiq-kicker">Section 7 &bull; Constitutional Parliamentary History</div>
          <h2 className="civiq-h2">Evolution of Indian Democracy</h2>
          <p className="civiq-lead" style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}>
            Track India&rsquo;s political phases and every Prime Minister&rsquo;s tenure from 1947 to the present using official archival records.
          </p>
        </div>
      </div>

      {/* Political Era Switcher */}
      <div className="hist-pol-eras">
        <button
          type="button"
          className={`hist-pol-era-btn ${selectedEraId === "all" ? "active" : ""}`}
          onClick={() => setSelectedEraId("all")}
        >
          <strong>All Periods (1947–Present)</strong>
          <span>Show all 15 Prime Ministerial tenures</span>
        </button>
        {POLITICAL_ERAS.map((era) => {
          const active = selectedEraId === era.id;
          return (
            <button
              key={era.id}
              type="button"
              className={`hist-pol-era-btn ${active ? "active" : ""}`}
              onClick={() => {
                setSelectedEraId(era.id);
                const firstMatch = PRIME_MINISTERS.find((p) => p.eraPeriod === era.range);
                if (firstMatch) setSelectedPmId(firstMatch.id);
              }}
            >
              <strong>{era.range}</strong>
              <span>{era.title}</span>
            </button>
          );
        })}
      </div>

      {selectedEraId !== "all" && (
        <div className="civiq-card-cream" style={{ marginBottom: "1.25rem", padding: "1rem 1.25rem" }}>
          <strong style={{ color: "var(--civiq-red)" }}>
            {POLITICAL_ERAS.find((e) => e.id === selectedEraId)?.range}:{" "}
            {POLITICAL_ERAS.find((e) => e.id === selectedEraId)?.title}
          </strong>
          <p style={{ marginTop: "0.3rem", fontSize: "0.9rem", color: "var(--civiq-charcoal)", lineHeight: 1.6 }}>
            {POLITICAL_ERAS.find((e) => e.id === selectedEraId)?.summary}
          </p>
        </div>
      )}

      {/* PM Timeline Grid + Active PM Inspector */}
      <div className="hist-pm-layout">
        <div className="hist-pm-strip" role="list" aria-label="Prime Ministers of India">
          {visiblePMs.map((pm) => {
            const active = pm.id === activePm.id;
            return (
              <button
                key={pm.id}
                type="button"
                role="listitem"
                onClick={() => setSelectedPmId(pm.id)}
                className={`hist-pm-item ${active ? "active" : ""}`}
              >
                <span className="hist-pm-order">{pm.order}</span>
                <strong className="hist-pm-name">{pm.name}</strong>
                <span className="hist-pm-tenure">{pm.tenure}</span>
                <span className="hist-pm-party">{pm.party}</span>
              </button>
            );
          })}
        </div>

        <div className="hist-pm-detail civiq-card">
          <div className="hist-pm-detail-grid">
            <ArchivalPhotoCard imageKey={activePm.imageKey} fallbackLabel={`${activePm.name} Portrait`} compact />

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div>
                <span className="civiq-badge civiq-badge-red">{activePm.order}</span>
                <h3 className="civiq-h2" style={{ marginTop: "0.45rem" }}>{activePm.name}</h3>
                <div style={{ fontSize: "0.86rem", fontWeight: 700, color: "#8A5D0B", marginTop: "0.2rem" }}>
                  {activePm.party} &bull; {activePm.tenure}
                </div>
              </div>

              <div className="hist-aspect-card">
                <h4>Major Historical Events</h4>
                <p>{activePm.events}</p>
              </div>
              <div className="hist-aspect-card">
                <h4>Major Policy &amp; Institutional Developments</h4>
                <p>{activePm.policies}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SourceReferenceSection sourceIds={["pmindia-archive", "eci"]} />
    </section>
  );
}

export function GeographicalEvolutionSection() {
  const [periodIdx, setPeriodIdx] = useState(0);
  const [hoveredStateId, setHoveredStateId] = useState(null);
  const [selectedStateId, setSelectedStateId] = useState("MH");

  const activePeriod = MAP_EVOLUTION_PERIODS[periodIdx] || MAP_EVOLUTION_PERIODS[0];
  const highlightedSet = useMemo(() => new Set(activePeriod.highlightIds), [activePeriod.highlightIds]);
  const inspectedState = useMemo(
    () => STATES_DATA.find((s) => s.id === (hoveredStateId || selectedStateId)) || STATES_DATA[0],
    [hoveredStateId, selectedStateId]
  );

  return (
    <section id="map-evolution" className="hist-section">
      <div className="hist-sec-heading">
        <div>
          <div className="civiq-kicker">Section 8 &bull; Federal Reorganisation (1947–Present)</div>
          <h2 className="civiq-h2">How India&rsquo;s Map Evolved</h2>
          <p className="civiq-lead" style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}>
            Explore the constitutional milestones through which princely unions, linguistic reorganisations, and new states shaped today&rsquo;s 28 States and 8 Union Territories.
          </p>
        </div>
      </div>

      {/* Period Timeline Buttons */}
      <div className="hist-map-years" role="tablist" aria-label="Historical map milestones">
        {MAP_EVOLUTION_PERIODS.map((p, idx) => (
          <button
            key={p.year}
            type="button"
            role="tab"
            aria-selected={idx === periodIdx}
            onClick={() => setPeriodIdx(idx)}
            className={`hist-year-chip ${idx === periodIdx ? "active" : ""}`}
          >
            {p.year}
          </button>
        ))}
      </div>

      <div className="hist-map-grid">
        {/* Interactive Map with strict historical boundary accuracy notice */}
        <div className="civiq-card" style={{ padding: "1.1rem" }}>
          <div className="hist-map-disclaimer">
            <strong>Cartographic Notice:</strong> Highlights modern State/UT administrative footprints impacted in <strong>{activePeriod.year}</strong>. Exact pre-1956 princely/provincial border polygons are explained historically beside the map rather than drawn speculatively.
          </div>

          <IndiaSvgMap
            selectedId={selectedStateId}
            hoveredId={hoveredStateId}
            onSelect={setSelectedStateId}
            onHover={setHoveredStateId}
            maxHeight={460}
            getFill={(st, _isSelected, isHovered) => {
              if (highlightedSet.has(st.id)) return isHovered ? "#8A0B14" : "#A80F19";
              return isHovered ? "#E5D3B3" : "#EFE6D8";
            }}
            isDarkFill={(st) => highlightedSet.has(st.id)}
          />

          <div className="hist-map-legend">
            <span>
              <i style={{ background: "#A80F19" }} /> Affected / Featured Footprint ({activePeriod.year})
            </span>
            <span>
              <i style={{ background: "#EFE6D8", border: "1px solid #D5C8B8" }} /> Other Regions ({inspectedState?.name} selected)
            </span>
          </div>
        </div>

        {/* Historical Explanation & Formation Chronology */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="civiq-card">
            <span className="civiq-badge civiq-badge-gold" style={{ marginBottom: "0.5rem" }}>
              Milestone Year: {activePeriod.year}
            </span>
            <h3 className="civiq-h2" style={{ fontSize: "1.35rem", marginBottom: "0.6rem" }}>
              {activePeriod.title}
            </h3>
            <p style={{ fontSize: "0.94rem", color: "var(--civiq-charcoal)", lineHeight: 1.65, marginBottom: "0.9rem" }}>
              {activePeriod.explanation}
            </p>

            <div className="hist-kv-list">
              <div>
                <strong>Capital / Administrative Hub:</strong> <span>{activePeriod.capitalNote}</span>
              </div>
              <div>
                <strong>Administrative Status:</strong> <span>{activePeriod.status}</span>
              </div>
              <div>
                <strong>Statutory / Constitutional Basis:</strong> <span>{activePeriod.statute}</span>
              </div>
            </div>
          </div>

          <div className="civiq-card" style={{ padding: "1rem 1.15rem" }}>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 800, color: "var(--civiq-charcoal)", marginBottom: "0.65rem" }}>
              Chronology of State &amp; UT Creation (1953–2020)
            </h4>
            <div className="hist-formation-scroll">
              <table className="hist-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>State / Territory Change</th>
                    <th>Capital</th>
                    <th>Enabling Act</th>
                  </tr>
                </thead>
                <tbody>
                  {STATE_FORMATION_LIST.map((row) => (
                    <tr key={`${row.year}-${row.state}`}>
                      <td><strong>{row.year}</strong></td>
                      <td>{row.state}</td>
                      <td>{row.capital}</td>
                      <td>{row.act}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <SourceReferenceSection sourceIds={["indiacode", "nai"]} />
    </section>
  );
}
