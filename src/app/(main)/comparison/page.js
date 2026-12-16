"use client";

import React, { useMemo, useState } from "react";
import { ChartCard, PageHeader, SectionHeading } from "@/components/UI";
import { VerticalBarChart } from "@/components/Charts";
import { CheckCircleIcon, SearchIcon } from "@/components/Icons";
import { POLITICAL_PARTIES, POLITICIANS_COMPARISON_DATA } from "@/data/politicsData";

export default function ComparisonPage() {
  const [mode, setMode] = useState("parties"); // "parties" | "politicians"

  const [partyAId, setPartyAId] = useState(POLITICAL_PARTIES[0].id);
  const [partyBId, setPartyBId] = useState(POLITICAL_PARTIES[1]?.id || POLITICAL_PARTIES[0].id);

  const [polAId, setPolAId] = useState(POLITICIANS_COMPARISON_DATA[0].id);
  const [polBId, setPolBId] = useState(POLITICIANS_COMPARISON_DATA[1].id);
  const [searchA, setSearchA] = useState("");
  const [searchB, setSearchB] = useState("");

  const partyA = useMemo(
    () => POLITICAL_PARTIES.find((p) => p.id === partyAId) || POLITICAL_PARTIES[0],
    [partyAId]
  );
  const partyB = useMemo(
    () => POLITICAL_PARTIES.find((p) => p.id === partyBId) || POLITICAL_PARTIES[1],
    [partyBId]
  );

  const polA = useMemo(
    () => POLITICIANS_COMPARISON_DATA.find((p) => p.id === polAId) || POLITICIANS_COMPARISON_DATA[0],
    [polAId]
  );
  const polB = useMemo(
    () => POLITICIANS_COMPARISON_DATA.find((p) => p.id === polBId) || POLITICIANS_COMPARISON_DATA[1],
    [polBId]
  );

  const listA = POLITICIANS_COMPARISON_DATA.filter(
    (p) =>
      p.name.toLowerCase().includes(searchA.toLowerCase()) ||
      p.constituency.toLowerCase().includes(searchA.toLowerCase())
  );
  const listB = POLITICIANS_COMPARISON_DATA.filter(
    (p) =>
      p.name.toLowerCase().includes(searchB.toLowerCase()) ||
      p.constituency.toLowerCase().includes(searchB.toLowerCase())
  );

  const resetSelections = () => {
    setPartyAId(POLITICAL_PARTIES[0].id);
    setPartyBId(POLITICAL_PARTIES[1]?.id || POLITICAL_PARTIES[0].id);
    setPolAId(POLITICIANS_COMPARISON_DATA[0].id);
    setPolBId(POLITICIANS_COMPARISON_DATA[1].id);
    setSearchA("");
    setSearchB("");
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

  const chartData = [
    { label: "Attendance (%)", a: polA.attendancePct, b: polB.attendancePct },
    { label: "Questions", a: polA.questionsAsked, b: polB.questionsAsked },
    { label: "Debates", a: polA.debatesParticipated, b: polB.debatesParticipated },
  ];

  const assetChartData = [
    { label: "Declared Assets (Cr)", a: polA.assetsCr, b: polB.assetsCr },
    { label: "Liabilities (Cr)", a: polA.liabilitiesCr, b: polB.liabilitiesCr },
    { label: "Experience (Yrs)", a: polA.experienceYears, b: polB.experienceYears },
  ];

  const comparisonRows = [
    { label: "Education", valA: polA.education, valB: polB.education },
    { label: "Political Experience", valA: `${polA.experienceYears} years (${polA.termsServed} terms)`, valB: `${polB.experienceYears} years (${polB.termsServed} terms)` },
    { label: "Election History", valA: polA.electionHistory, valB: polB.electionHistory },
    { label: "Declared Assets", valA: `₹ ${polA.assetsCr} Crore`, valB: `₹ ${polB.assetsCr} Crore` },
    { label: "Declared Liabilities", valA: `₹ ${polA.liabilitiesCr} Crore`, valB: `₹ ${polB.liabilitiesCr} Crore` },
    { label: "Disclosed Criminal Cases & Legal Status", valA: polA.criminalCases, valB: polB.criminalCases },
    { label: "Parliamentary Attendance", valA: `${polA.attendancePct}%`, valB: `${polB.attendancePct}%` },
    { label: "Questions Asked", valA: `${polA.questionsAsked} questions`, valB: `${polB.questionsAsked} questions` },
    { label: "Debates Participated", valA: `${polA.debatesParticipated} debates`, valB: `${polB.debatesParticipated} debates` },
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
                  color="#A80F19"
                  secondaryColor="#D69A24"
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
          <div>
            {/* Side-by-Side Politician Selection Panels */}
            <div className="grid-2" style={{ marginBottom: "2.25rem" }}>
              {[
                { slot: "Politician A", pol: polA, setId: setPolAId, search: searchA, setSearch: setSearchA, options: listA, accent: "var(--civiq-red)" },
                { slot: "Politician B", pol: polB, setId: setPolBId, search: searchB, setSearch: setSearchB, options: listB, accent: "var(--civiq-gold)" },
              ].map((panel) => (
                <div key={panel.slot} className="civiq-card" style={{ borderTop: `4px solid ${panel.accent}` }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                    <span className="civiq-badge civiq-badge-muted">Select {panel.slot}</span>
                    <span style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>Age {panel.pol.age}</span>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem", marginBottom: "1rem" }}>
                    <div style={{ position: "relative" }}>
                      <span style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
                        <SearchIcon size={14} />
                      </span>
                      <input
                        type="text"
                        className="civiq-input"
                        style={{ paddingLeft: "1.95rem", fontSize: "0.84rem" }}
                        placeholder={`Filter ${panel.slot}...`}
                        value={panel.search}
                        onChange={(e) => panel.setSearch(e.target.value)}
                      />
                    </div>
                    <select
                      className="civiq-select"
                      style={{ fontSize: "0.84rem" }}
                      value={panel.pol.id}
                      onChange={(e) => panel.setId(e.target.value)}
                      aria-label={`Select ${panel.slot}`}
                    >
                      {panel.options.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.95rem", borderRadius: "12px", background: "var(--civiq-cream)" }}>
                    <div
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        background: panel.accent,
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.2rem",
                        fontWeight: 900,
                        flexShrink: 0,
                      }}
                    >
                      {panel.pol.initials}
                    </div>
                    <div>
                      <h2 className="civiq-h3" style={{ fontSize: "1.12rem" }}>{panel.pol.name}</h2>
                      <div style={{ fontSize: "0.83rem", color: "var(--civiq-text-muted)" }}>{panel.pol.constituency}</div>
                      <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--civiq-red)", marginTop: "0.2rem" }}>
                        {panel.pol.party}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Comparison Indicator Cards */}
            <div className="stat-grid" style={{ marginBottom: "2.25rem" }}>
              <div className="civiq-card" style={{ textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Attendance Difference</div>
                <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--civiq-charcoal)", margin: "0.3rem 0" }}>
                  {polA.attendancePct}% vs {polB.attendancePct}%
                </div>
                <span className="civiq-badge civiq-badge-green">
                  Higher: {polA.attendancePct >= polB.attendancePct ? polA.initials : polB.initials}
                </span>
              </div>

              <div className="civiq-card" style={{ textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Questions Asked</div>
                <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--civiq-charcoal)", margin: "0.3rem 0" }}>
                  {polA.questionsAsked} vs {polB.questionsAsked}
                </div>
                <span className="civiq-badge civiq-badge-gold">
                  Higher: {polA.questionsAsked >= polB.questionsAsked ? polA.initials : polB.initials}
                </span>
              </div>

              <div className="civiq-card" style={{ textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Net Declared Assets</div>
                <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--civiq-charcoal)", margin: "0.3rem 0" }}>
                  ₹{polA.assetsCr}Cr vs ₹{polB.assetsCr}Cr
                </div>
                <span className="civiq-badge civiq-badge-muted">Affidavit Mock</span>
              </div>

              <div className="civiq-card" style={{ textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Experience</div>
                <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--civiq-charcoal)", margin: "0.3rem 0" }}>
                  {polA.experienceYears}y vs {polB.experienceYears}y
                </div>
                <span className="civiq-badge civiq-badge-navy">Legislative Tenure</span>
              </div>
            </div>

            {/* Visual Bar Charts */}
            <div className="grid-2" style={{ marginBottom: "2.5rem" }}>
              <ChartCard
                title="Parliamentary Participation Comparison"
                subtitle={`${polA.initials} (Civic Red) vs ${polB.initials} (Indian Gold)`}
                source="Parliamentary Activity Summary (Mock)"
              >
                <VerticalBarChart data={chartData} xKey="label" yKey="a" secondaryKey="b" color="#A80F19" secondaryColor="#D69A24" />
              </ChartCard>

              <ChartCard
                title="Assets, Liabilities & Tenure Comparison"
                subtitle={`${polA.initials} (Civic Red) vs ${polB.initials} (Indian Gold)`}
                source="Affidavit Disclosure Summary (Mock)"
              >
                <VerticalBarChart data={assetChartData} xKey="label" yKey="a" secondaryKey="b" color="#A80F19" secondaryColor="#D69A24" />
              </ChartCard>
            </div>

            {/* Side-by-Side Comparison Table */}
            <SectionHeading
              kicker="Detailed Public Record"
              title="Side-by-Side Comparison Table"
              description="Structured comparison across education, experience, finances, legal disclosures, and legislative output."
            />

            <div className="civiq-table-wrap" style={{ marginBottom: "2.25rem" }}>
              <table className="civiq-table">
                <thead>
                  <tr>
                    <th style={{ width: "26%" }}>Comparison Category</th>
                    <th style={{ width: "37%", color: "var(--civiq-red)" }}>{polA.name}</th>
                    <th style={{ width: "37%", color: "#8A5D0B" }}>{polB.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.label}>
                      <td><strong style={{ color: "var(--civiq-charcoal)" }}>{row.label}</strong></td>
                      <td>{row.valA}</td>
                      <td>{row.valB}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Publicly Documented Achievements */}
            <div className="grid-2">
              {[
                { pol: polA, badge: "civiq-badge-red" },
                { pol: polB, badge: "civiq-badge-gold" },
              ].map(({ pol, badge }) => (
                <div key={pol.id} className="civiq-card">
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.9rem" }}>
                    <h3 className="civiq-h3">Publicly Documented Achievements</h3>
                    <span className={`civiq-badge ${badge}`}>{pol.initials}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                    {pol.achievements.map((ach) => (
                      <div key={ach} style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem", fontSize: "0.9rem" }}>
                        <span style={{ color: "var(--civiq-green)", marginTop: 2, flexShrink: 0 }}>
                          <CheckCircleIcon size={16} />
                        </span>
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
