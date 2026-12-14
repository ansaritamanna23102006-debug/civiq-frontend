"use client";

import React, { useMemo, useState } from "react";
import { ChartCard, PageHeader, SectionHeading } from "@/components/UI";
import { VerticalBarChart } from "@/components/Charts";
import { CheckCircleIcon, ScalesIcon, SearchIcon } from "@/components/Icons";
import { POLITICIANS_COMPARISON_DATA } from "@/data/politicsData";

export default function ComparisonPage() {
  const [polAId, setPolAId] = useState(POLITICIANS_COMPARISON_DATA[0].id);
  const [polBId, setPolBId] = useState(POLITICIANS_COMPARISON_DATA[1].id);
  const [searchA, setSearchA] = useState("");
  const [searchB, setSearchB] = useState("");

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
    setPolAId(POLITICIANS_COMPARISON_DATA[0].id);
    setPolBId(POLITICIANS_COMPARISON_DATA[1].id);
    setSearchA("");
    setSearchB("");
  };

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
        kicker="Representative Accountability"
        title="Compare. Understand. Decide."
        description="Explore public records and compare political representatives through available information side by side."
        badge={
          <span className="illustrative-note">
            Illustrative representative profiles modeled after ECI affidavits &amp; Sansad attendance records
          </span>
        }
        actions={
          <button type="button" className="btn-secondary btn-sm" onClick={resetSelections}>
            Reset Selection
          </button>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2.25rem", paddingBottom: "4rem" }}>
        {/* Side-by-Side Selection Panels */}
        <div className="grid-2" style={{ marginBottom: "2.25rem" }}>
          {[
            { slot: "Politician A", pol: polA, setId: setPolAId, search: searchA, setSearch: setSearchA, options: listA, accent: "var(--civiq-red)" },
            { slot: "Politician B", pol: polB, setId: setPolBId, search: searchB, setSearch: setSearchB, options: listB, accent: "var(--civiq-navy)" },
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
                  <div style={{ fontSize: "0.8rem", fontWeight: 700, color: panel.accent, marginTop: "0.2rem" }}>
                    {panel.pol.party}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Comparison Indicator Cards */}
        <div className="grid-4" style={{ marginBottom: "2.25rem" }}>
          <div className="civiq-card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Attendance Difference</div>
            <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--civiq-navy)", margin: "0.3rem 0" }}>
              {polA.attendancePct}% vs {polB.attendancePct}%
            </div>
            <span className="civiq-badge civiq-badge-green">
              Higher: {polA.attendancePct >= polB.attendancePct ? polA.initials : polB.initials}
            </span>
          </div>

          <div className="civiq-card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Questions Asked</div>
            <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--civiq-navy)", margin: "0.3rem 0" }}>
              {polA.questionsAsked} vs {polB.questionsAsked}
            </div>
            <span className="civiq-badge civiq-badge-gold">
              Higher: {polA.questionsAsked >= polB.questionsAsked ? polA.initials : polB.initials}
            </span>
          </div>

          <div className="civiq-card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Net Declared Assets</div>
            <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--civiq-navy)", margin: "0.3rem 0" }}>
              ₹{polA.assetsCr}Cr vs ₹{polB.assetsCr}Cr
            </div>
            <span className="civiq-badge civiq-badge-muted">Affidavit Mock</span>
          </div>

          <div className="civiq-card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Experience</div>
            <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--civiq-navy)", margin: "0.3rem 0" }}>
              {polA.experienceYears}y vs {polB.experienceYears}y
            </div>
            <span className="civiq-badge civiq-badge-navy">Legislative Tenure</span>
          </div>
        </div>

        {/* Visual Bar Charts */}
        <div className="grid-2" style={{ marginBottom: "2.5rem" }}>
          <ChartCard
            title="Parliamentary Participation Comparison"
            subtitle={`${polA.initials} (Red) vs ${polB.initials} (Navy)`}
            source="Parliamentary Activity Summary (Mock)"
          >
            <VerticalBarChart data={chartData} xKey="label" yKey="a" secondaryKey="b" color="#B5121B" secondaryColor="#17233B" />
          </ChartCard>

          <ChartCard
            title="Assets, Liabilities & Tenure Comparison"
            subtitle={`${polA.initials} (Red) vs ${polB.initials} (Navy)`}
            source="Affidavit Disclosure Summary (Mock)"
          >
            <VerticalBarChart data={assetChartData} xKey="label" yKey="a" secondaryKey="b" color="#B5121B" secondaryColor="#17233B" />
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
                <th style={{ width: "37%", color: "var(--civiq-navy)" }}>{polB.name}</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.label}>
                  <td><strong style={{ color: "var(--civiq-navy)" }}>{row.label}</strong></td>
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
            { pol: polB, badge: "civiq-badge-navy" },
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
    </div>
  );
}
