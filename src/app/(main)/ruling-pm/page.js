"use client";

import React from "react";
import Link from "next/link";
import { ChartCard, PageHeader, SectionHeading } from "@/components/UI";
import { DonutChart } from "@/components/Charts";
import { ArrowRightIcon, ParliamentIcon } from "@/components/Icons";
import CurrentRulingPartySection from "@/components/politics/CurrentRulingPartySection";
import { CURRENT_GOVERNMENT } from "@/data/politicsData";

export default function RulingGovernmentPage() {
  const { primeMinister, governmentFormation, oppositionLeadership, lokSabhaComposition, rajyaSabhaComposition, previousPMs } =
    CURRENT_GOVERNMENT;

  return (
    <div>
      <PageHeader
        kicker="Union Executive & Parliament"
        title="Current Ruling Government of India"
        description="Structured civic profile of the Prime Minister, Union Council of Ministers, Opposition leadership, and parliamentary seat composition across the Lok Sabha and Rajya Sabha."
        badge={
          <span className="illustrative-note">
            18th Lok Sabha reference structure &bull; Neutral institutional presentation
          </span>
        }
        actions={
          <Link href="/politics" className="btn-secondary btn-sm">
            <span>All Political Parties</span>
            <ArrowRightIcon size={14} />
          </Link>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2.25rem", paddingBottom: "4rem" }}>
        {/* Current PM + Government Formation */}
        <div className="grid-2" style={{ marginBottom: "2.5rem" }}>
          <div className="civiq-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.2rem" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "16px",
                    background: "var(--civiq-navy)",
                    color: "#FFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.35rem",
                    fontWeight: 900,
                    flexShrink: 0,
                  }}
                >
                  NM
                </div>
                <div>
                  <span className="civiq-badge civiq-badge-gold" style={{ marginBottom: "0.3rem" }}>
                    {primeMinister.title}
                  </span>
                  <h2 className="civiq-h2" style={{ fontSize: "1.45rem" }}>{primeMinister.name}</h2>
                </div>
              </div>

              <p style={{ fontSize: "0.94rem", color: "var(--civiq-text-muted)", lineHeight: 1.65, marginBottom: "1rem" }}>
                {primeMinister.background}
              </p>
            </div>

            <div className="grid-2" style={{ gap: "0.75rem" }}>
              <div style={{ padding: "0.75rem", borderRadius: 10, background: "var(--civiq-cream)" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Ruling Party</div>
                <strong style={{ fontSize: "0.88rem", color: "var(--civiq-navy)" }}>{primeMinister.party}</strong>
              </div>
              <div style={{ padding: "0.75rem", borderRadius: 10, background: "var(--civiq-cream)" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Ruling Alliance</div>
                <strong style={{ fontSize: "0.88rem", color: "var(--civiq-navy)" }}>{primeMinister.alliance}</strong>
              </div>
              <div style={{ padding: "0.75rem", borderRadius: 10, background: "var(--civiq-cream)" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Constituency</div>
                <strong style={{ fontSize: "0.88rem", color: "var(--civiq-navy)" }}>{primeMinister.constituency}</strong>
              </div>
              <div style={{ padding: "0.75rem", borderRadius: 10, background: "var(--civiq-cream)" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Tenure</div>
                <strong style={{ fontSize: "0.88rem", color: "var(--civiq-navy)" }}>{primeMinister.termStart}</strong>
              </div>
            </div>
          </div>

          <div className="civiq-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.1rem" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "0.75rem" }}>
                <ParliamentIcon size={22} />
                <h2 className="civiq-h3">Government Formation &amp; Majority</h2>
              </div>
              <p style={{ fontSize: "0.92rem", color: "var(--civiq-text-muted)", lineHeight: 1.6, marginBottom: "1rem" }}>
                {governmentFormation.formationSummary}
              </p>
              <div className="grid-3" style={{ gap: "0.75rem", marginBottom: "1rem" }}>
                <div style={{ padding: "0.85rem", borderRadius: 10, background: "var(--civiq-navy-soft)", textAlign: "center" }}>
                  <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--civiq-navy)" }}>{governmentFormation.ndaSeats}</div>
                  <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>NDA Coalition</div>
                </div>
                <div style={{ padding: "0.85rem", borderRadius: 10, background: "var(--civiq-red-soft)", textAlign: "center" }}>
                  <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--civiq-red)" }}>{governmentFormation.indiaBlocSeats}</div>
                  <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>INDIA Bloc</div>
                </div>
                <div style={{ padding: "0.85rem", borderRadius: 10, background: "var(--civiq-gold-soft)", textAlign: "center" }}>
                  <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "#8A6405" }}>{governmentFormation.majorityMark}</div>
                  <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>Majority Mark</div>
                </div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.78rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--civiq-navy)", marginBottom: "0.6rem" }}>
                Opposition Leadership
              </div>
              <div className="grid-2" style={{ gap: "0.75rem" }}>
                {oppositionLeadership.map((op) => (
                  <div key={op.name} style={{ padding: "0.8rem", borderRadius: 10, border: "1px solid var(--civiq-border)", background: "var(--civiq-offwhite)" }}>
                    <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-red)" }}>{op.role}</div>
                    <strong style={{ fontSize: "0.95rem", color: "var(--civiq-navy)", display: "block" }}>{op.name}</strong>
                    <span style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)" }}>{op.party} &bull; {op.constituency}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Parliamentary Composition Charts */}
        <SectionHeading
          kicker="Bicameral Composition"
          title="Lok Sabha & Rajya Sabha Seat Balance"
          description="Approximate seat share across governing coalition, opposition alliance, and non-aligned members."
        />

        <div className="grid-2" style={{ marginBottom: "3rem" }}>
          <ChartCard title="Lok Sabha (543 Elected Seats)" subtitle="18th Lok Sabha Coalition Distribution" source="Parliamentary Seat Ledger (Illustrative)">
            <DonutChart
              segments={lokSabhaComposition.map((s) => ({
                label: `${s.label} (${s.seats})`,
                value: Math.round((s.seats / 543) * 100),
                color: s.color,
              }))}
              centerValue="543"
              centerLabel="Total Seats"
            />
          </ChartCard>

          <ChartCard title="Rajya Sabha (245 Strength)" subtitle="Council of States Indicative Composition" source="Rajya Sabha Secretariat Overview (Illustrative)">
            <DonutChart
              segments={rajyaSabhaComposition.map((s) => ({
                label: `${s.label} (${s.seats})`,
                value: Math.round((s.seats / 245) * 100),
                color: s.color,
              }))}
              centerValue="245"
              centerLabel="House Strength"
            />
          </ChartCard>
        </div>

        {/* Current Ruling Party & Full Council of Ministers (from CRP.pdf as on 30.11.2026) */}
        <CurrentRulingPartySection compact />

        {/* Previous Prime Ministers */}
        <SectionHeading
          kicker="Historical Continuity"
          title="Previous Prime Ministers of India"
          description="Chronological record of heads of government from 1947 to 2014."
        />

        <div className="civiq-table-wrap">
          <table className="civiq-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Prime Minister</th>
                <th>Tenure</th>
                <th>Party</th>
              </tr>
            </thead>
            <tbody>
              {previousPMs.map((pm, i) => (
                <tr key={pm.name}>
                  <td><strong>{i + 1}</strong></td>
                  <td><strong style={{ color: "var(--civiq-navy)" }}>{pm.name}</strong></td>
                  <td>{pm.term}</td>
                  <td><span className="civiq-badge civiq-badge-muted">{pm.party}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
