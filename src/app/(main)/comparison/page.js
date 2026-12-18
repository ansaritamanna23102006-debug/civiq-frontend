"use client";

import React, { useMemo, useState } from "react";
import { ChartCard, PageHeader, SectionHeading } from "@/components/UI";
import { VerticalBarChart } from "@/components/Charts";
import MpComparePanel from "@/components/politics/MpComparePanel";
import { POLITICAL_PARTIES } from "@/data/politicsData";

export default function ComparisonPage() {
  const [mode, setMode] = useState("parties"); // "parties" | "politicians"

  const [partyAId, setPartyAId] = useState(POLITICAL_PARTIES[0].id);
  const [partyBId, setPartyBId] = useState(POLITICAL_PARTIES[1]?.id || POLITICAL_PARTIES[0].id);

  const partyA = useMemo(
    () => POLITICAL_PARTIES.find((p) => p.id === partyAId) || POLITICAL_PARTIES[0],
    [partyAId]
  );
  const partyB = useMemo(
    () => POLITICAL_PARTIES.find((p) => p.id === partyBId) || POLITICAL_PARTIES[1],
    [partyBId]
  );

  const resetSelections = () => {
    setPartyAId(POLITICAL_PARTIES[0].id);
    setPartyBId(POLITICAL_PARTIES[1]?.id || POLITICAL_PARTIES[0].id);
  };

  const partySeatChartData = [
    { label: "Lok Sabha Seats", a: partyA.lokSabhaSeats, b: partyB.lokSabhaSeats },
    { label: "Rajya Sabha Seats", a: partyA.rajyaSabhaSeats, b: partyB.rajyaSabhaSeats },
  ];

  const partyMatrixRows = [
    { label: "Official Name", valA: partyA.name, valB: partyB.name },
    { label: "ECI Classification", valA: partyA.type, valB: partyB.type },
    { label: "Founded", valA: partyA.founded, valB: partyB.founded },
    { label: "Headquarters", valA: partyA.hq, valB: partyB.hq },
    { label: "Current Leadership", valA: partyA.leadership, valB: partyB.leadership },
    { label: "Coalition / Bloc", valA: partyA.alliance, valB: partyB.alliance },
    { label: "Lok Sabha Seats", valA: `${partyA.lokSabhaSeats} seats`, valB: `${partyB.lokSabhaSeats} seats` },
    { label: "Rajya Sabha Seats", valA: `${partyA.rajyaSabhaSeats} seats`, valB: `${partyB.rajyaSabhaSeats} seats` },
    { label: "State Governance Footprint", valA: partyA.statesGoverned, valB: partyB.statesGoverned },
    { label: "Institutional Overview", valA: partyA.overview, valB: partyB.overview },
  ];

  return (
    <div>
      <PageHeader
        kicker="Political Neutrality & Accountability"
        title={
          <>
            Compare{" "}
            <span style={{ color: "var(--civiq-red)" }}>
              {mode === "parties" ? "Political Parties" : "Representatives"}
            </span>
          </>
        }
        description="Equal-weight side-by-side comparison of Indian political parties and elected representatives using standardized governance and affidavit metrics."
        badge={
          <span className="illustrative-note">
            Strict Neutrality &bull; Identical card structure and typography for every party &amp; leader
          </span>
        }
        actions={
          <button type="button" className="btn-secondary btn-sm" onClick={resetSelections}>
            Reset Selection
          </button>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "1.75rem", paddingBottom: "4rem" }}>
        {/* Comparison Mode Switcher */}
        <div className="civiq-tabs" role="tablist" aria-label="Comparison type" style={{ marginBottom: "1.75rem" }}>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "parties"}
            className={`civiq-tab ${mode === "parties" ? "active" : ""}`}
            onClick={() => setMode("parties")}
          >
            Compare Political Parties
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "politicians"}
            className={`civiq-tab ${mode === "politicians" ? "active" : ""}`}
            onClick={() => setMode("politicians")}
          >
            Compare Politicians
          </button>
        </div>

        {mode === "parties" ? (
          <div>
            {/* Equal Side-by-Side Party Selectors */}
            <div className="grid-2" style={{ marginBottom: "2rem" }}>
              {[
                { slot: "Party A", party: partyA, setId: setPartyAId, accent: "var(--civiq-red)" },
                { slot: "Party B", party: partyB, setId: setPartyBId, accent: "var(--civiq-gold)" },
              ].map((panel) => (
                <div
                  key={panel.slot}
                  className="civiq-card"
                  style={{ borderTop: `4px solid ${panel.accent}`, display: "flex", flexDirection: "column", gap: "0.95rem" }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                    <span className="civiq-badge civiq-badge-muted">Select {panel.slot}</span>
                    <span className="civiq-badge civiq-badge-gold">{panel.party.type}</span>
                  </div>

                  <select
                    aria-label={`Select ${panel.slot}`}
                    className="civiq-select"
                    value={panel.party.id}
                    onChange={(e) => panel.setId(e.target.value)}
                  >
                    {POLITICAL_PARTIES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.abbr} — {p.name}
                      </option>
                    ))}
                  </select>

                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.95rem", borderRadius: "12px", background: "var(--civiq-ivory)", border: "1px solid var(--civiq-border)" }}>
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: "12px",
                        background: "var(--civiq-white)",
                        border: `2px solid ${panel.accent}`,
                        color: "var(--civiq-charcoal)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.95rem",
                        fontWeight: 900,
                        flexShrink: 0,
                      }}
                    >
                      {panel.party.abbr}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <h2 className="civiq-h3" style={{ fontSize: "1.08rem" }}>{panel.party.name}</h2>
                      <div style={{ fontSize: "0.82rem", color: "var(--civiq-text-muted)" }}>
                        Founded {panel.party.founded} &bull; {panel.party.hq}
                      </div>
                      <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--civiq-red)", marginTop: "0.2rem" }}>
                        Alliance: {panel.party.alliance}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
                    <div className="civiq-card-cream" style={{ padding: "0.75rem", textAlign: "center" }}>
                      <div style={{ fontSize: "1.25rem", fontWeight: 900, color: "var(--civiq-charcoal)" }}>
                        {panel.party.lokSabhaSeats}
                      </div>
                      <div style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--civiq-text-muted)" }}>
                        Lok Sabha Seats
                      </div>
                    </div>
                    <div className="civiq-card-cream" style={{ padding: "0.75rem", textAlign: "center" }}>
                      <div style={{ fontSize: "1.25rem", fontWeight: 900, color: "var(--civiq-charcoal)" }}>
                        {panel.party.rajyaSabhaSeats}
                      </div>
                      <div style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--civiq-text-muted)" }}>
                        Rajya Sabha Seats
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Visual Seat Chart */}
            <div style={{ marginBottom: "2.25rem" }}>
              <ChartCard
                title="Parliamentary Chamber Comparison"
                subtitle={`${partyA.abbr} (Civic Red) vs ${partyB.abbr} (Indian Gold)`}
                source="18th Lok Sabha & Rajya Sabha Composition Reference"
              >
                <VerticalBarChart
                  data={partySeatChartData}
                  xKey="label"
                  yKey="a"
                  secondaryKey="b"
                  color="#D7141E"
                  secondaryColor="#E0A526"
                />
              </ChartCard>
            </div>

            {/* Governance & Policy Matrix Table */}
            <SectionHeading
              kicker="Equal-Weight Comparison"
              title="Party Governance & Policy Matrix"
              description="Neutral side-by-side comparison across registration, organization, and parliamentary seats."
            />
            <div className="civiq-table-wrap">
              <table className="civiq-table">
                <thead>
                  <tr>
                    <th style={{ width: "26%" }}>Attribute</th>
                    <th style={{ width: "37%", color: "var(--civiq-red)" }}>{partyA.abbr} — {partyA.name}</th>
                    <th style={{ width: "37%", color: "#8A5D0B" }}>{partyB.abbr} — {partyB.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {partyMatrixRows.map((row) => (
                    <tr key={row.label}>
                      <td><strong style={{ color: "var(--civiq-charcoal)" }}>{row.label}</strong></td>
                      <td>{row.valA}</td>
                      <td>{row.valB}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <MpComparePanel />
        )}
      </div>
    </div>
  );
}
