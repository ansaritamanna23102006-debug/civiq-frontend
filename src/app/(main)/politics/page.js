"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PageHeader, SectionHeading } from "@/components/UI";
import { ArrowRightIcon, CloseIcon, ParliamentIcon, SearchIcon } from "@/components/Icons";
import AffidavitDirectoryPanel from "@/components/politics/AffidavitDirectoryPanel";
import CurrentRulingPartySection from "@/components/politics/CurrentRulingPartySection";
import MpladsTrackerPanel from "@/components/politics/MpladsTrackerPanel";
import { ELECTION_HISTORY, POLITICAL_PARTIES } from "@/data/politicsData";

const POLITICS_TABS = [
  { id: "parties", label: "Parties & Parliament" },
  { id: "lok-sabha-mps", label: "2024 Lok Sabha MPs" },
  { id: "mlas", label: "State MLAs" },
  { id: "mplads", label: "MPLADS Fund & Works" },
];

export default function PoliticsPage() {
  const [activeTab, setActiveTab] = useState("parties");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedParty, setSelectedParty] = useState(null);

  const filteredParties = useMemo(() => {
    const q = search.trim().toLowerCase();
    return POLITICAL_PARTIES.filter((p) => {
      const matchesType = typeFilter === "All" || p.type === typeFilter;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.abbr.toLowerCase().includes(q) ||
        p.leadership.toLowerCase().includes(q) ||
        p.alliance.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [search, typeFilter]);

  return (
    <div>
      <PageHeader
        kicker="Political Directory & Parliament"
        title="Indian Political Parties & Institutions"
        description="A neutral, equal-treatment directory of National Parties, Regional Parties, Alliances, Parliamentary Chambers, Leaders, and Lok Sabha Election History."
        badge={
          <span className="civiq-badge civiq-badge-gold">
            Strict Visual Neutrality &bull; Equal Card Treatment for Every Party
          </span>
        }
        actions={
          <>
            <Link href="/comparison" className="btn-secondary btn-sm">
              <span>Compare Politicians</span>
            </Link>
            <Link href="/ruling-pm" className="btn-primary btn-sm">
              <span>Current Government</span>
              <ArrowRightIcon size={14} />
            </Link>
          </>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "1.75rem", paddingBottom: "4rem" }}>
        {/* Four-Module Politics Navigation Tabs */}
        <div className="civiq-tabs" role="tablist" aria-label="Political Intelligence Modules" style={{ marginBottom: "2rem" }}>
          {POLITICS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`civiq-tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "lok-sabha-mps" && <AffidavitDirectoryPanel mode="mp" />}

        {activeTab === "mlas" && <AffidavitDirectoryPanel mode="mla" />}

        {activeTab === "mplads" && <MpladsTrackerPanel />}

        {activeTab === "parties" && (
          <>
            <CurrentRulingPartySection compact />

            {/* Parliament & Alliances Summary */}
        <div className="grid-3" style={{ marginBottom: "2.5rem" }}>
          <div className="civiq-card">
            <span className="civiq-badge civiq-badge-navy" style={{ marginBottom: "0.65rem" }}>Lok Sabha</span>
            <h3 className="civiq-h3">House of the People (543 Seats)</h3>
            <p style={{ fontSize: "0.87rem", color: "var(--civiq-text-muted)", marginTop: "0.35rem" }}>
              Directly elected by Indian citizens across single-member territorial constituencies for a five-year term.
            </p>
          </div>
          <div className="civiq-card">
            <span className="civiq-badge civiq-badge-gold" style={{ marginBottom: "0.65rem" }}>Rajya Sabha</span>
            <h3 className="civiq-h3">Council of States (245 Strength)</h3>
            <p style={{ fontSize: "0.87rem", color: "var(--civiq-text-muted)", marginTop: "0.35rem" }}>
              Permanent federal chamber elected by State MLAs (plus 12 nominated experts) with staggered 6-year terms.
            </p>
          </div>
          <div className="civiq-card">
            <span className="civiq-badge civiq-badge-red" style={{ marginBottom: "0.65rem" }}>Political Alliances</span>
            <h3 className="civiq-h3">NDA, INDIA &amp; Unaligned</h3>
            <p style={{ fontSize: "0.87rem", color: "var(--civiq-text-muted)", marginTop: "0.35rem" }}>
              Multi-party coalitions coordinate parliamentary majorities and state-level seat sharing across India&apos;s federal landscape.
            </p>
          </div>
        </div>

        {/* Search & Filter Controls */}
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
          <div className="civiq-tabs">
            {["All", "National Party", "Regional Party"].map((t) => (
              <button
                key={t}
                type="button"
                className={`civiq-tab ${typeFilter === t ? "active" : ""}`}
                onClick={() => setTypeFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div style={{ position: "relative", minWidth: 260, flex: "0 1 320px" }}>
            <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
              <SearchIcon size={16} />
            </span>
            <input
              type="text"
              className="civiq-input"
              style={{ paddingLeft: "2.2rem" }}
              placeholder="Search party name, leader, or alliance..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Equal-Treatment Political Party Cards */}
        <SectionHeading
          kicker="Party Registry"
          title={`Political Parties (${filteredParties.length})`}
          description="Every party card follows an identical neutral layout, typography, and color frame."
        />

        <div className="grid-3" style={{ marginBottom: "3.25rem" }}>
          {filteredParties.map((party) => (
            <div key={party.id} className="civiq-card civiq-card-hover" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", marginBottom: "0.9rem" }}>
                  {/* Uniform Neutral Logo Placeholder */}
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "12px",
                      background: "var(--civiq-cream)",
                      border: "1px solid var(--civiq-border)",
                      color: "var(--civiq-navy)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 900,
                      fontSize: "0.86rem",
                    }}
                  >
                    {party.abbr}
                  </div>
                  <span className="civiq-badge civiq-badge-muted">{party.type}</span>
                </div>

                <h3 className="civiq-h3" style={{ marginBottom: "0.5rem" }}>{party.name}</h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.84rem", color: "var(--civiq-text-muted)" }}>
                  <div><strong style={{ color: "var(--civiq-navy)" }}>Founded:</strong> {party.founded}</div>
                  <div><strong style={{ color: "var(--civiq-navy)" }}>Headquarters:</strong> {party.hq}</div>
                  <div><strong style={{ color: "var(--civiq-navy)" }}>Leadership:</strong> {party.leadership}</div>
                  <div>
                    <strong style={{ color: "var(--civiq-navy)" }}>Parliament:</strong> {party.lokSabhaSeats} LS &bull; {party.rajyaSabhaSeats} RS
                  </div>
                </div>
              </div>

              <div style={{ paddingTop: "0.75rem", borderTop: "1px solid #F1ECE4", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className="civiq-badge civiq-badge-navy">Alliance: {party.alliance}</span>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() => setSelectedParty(party)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* General Election History */}
        <SectionHeading
          kicker="Electoral Record"
          title="Recent Lok Sabha Election History"
          description="Summary of voter turnout, winning coalitions, and opposition strength across recent national elections."
        />

        <div className="civiq-table-wrap civiq-table-fit">
          <table className="civiq-table">
            <thead>
              <tr>
                <th>Election Year</th>
                <th>Voter Turnout</th>
                <th>Governing Coalition</th>
                <th>Single Largest Party</th>
                <th>Principal Opposition</th>
              </tr>
            </thead>
            <tbody>
              {ELECTION_HISTORY.map((row) => (
                <tr key={row.year}>
                  <td><strong style={{ color: "var(--civiq-red)" }}>{row.year}</strong></td>
                  <td><strong>{row.turnout}</strong></td>
                  <td>{row.winnerBloc}</td>
                  <td>{row.singleLargest}</td>
                  <td>{row.mainOpposition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
          </>
        )}
      </div>

      {/* Party Details Modal */}
      {selectedParty && (
        <div className="civiq-modal-backdrop" onClick={() => setSelectedParty(null)} role="dialog" aria-modal="true">
          <div className="civiq-modal-box" onClick={(e) => e.stopPropagation()} style={{ padding: "1.75rem", maxWidth: 540 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: "var(--civiq-cream)", border: "1px solid var(--civiq-border)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "var(--civiq-navy)" }}>
                  {selectedParty.abbr}
                </div>
                <div>
                  <h3 className="civiq-h3">{selectedParty.name}</h3>
                  <span style={{ fontSize: "0.8rem", color: "var(--civiq-text-muted)" }}>{selectedParty.type} &bull; Est. {selectedParty.founded}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedParty(null)}
                style={{ width: 34, height: 34, borderRadius: 8, border: "1px solid var(--civiq-border)", background: "var(--civiq-cream)", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
              >
                <CloseIcon size={16} />
              </button>
            </div>

            <p style={{ fontSize: "0.94rem", color: "var(--civiq-text)", lineHeight: 1.65, marginBottom: "1rem" }}>
              {selectedParty.overview}
            </p>

            {selectedParty.rulingContext && (
              <div
                style={{
                  background: "#FFF9F1",
                  border: "1px solid #E0A526",
                  borderRadius: 10,
                  padding: "0.75rem 0.9rem",
                  marginBottom: "1rem",
                  fontSize: "0.82rem",
                  color: "#171717",
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: "#D7141E", display: "block", marginBottom: "0.2rem" }}>
                  Current Ruling Party Record (As on {selectedParty.rulingContext.displayDate})
                </strong>
                {selectedParty.rulingContext.attributionNotice} Associated Union Council of
                Ministers roster: {selectedParty.rulingContext.councilCount} portfolio holders in{" "}
                <strong>{selectedParty.rulingContext.documentFile}</strong>.
              </div>
            )}

            <div className="grid-2" style={{ gap: "0.75rem", marginBottom: "1.25rem" }}>
              <div className="civiq-card-cream" style={{ padding: "0.85rem" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>Lok Sabha / Rajya Sabha</div>
                <strong style={{ color: "var(--civiq-navy)" }}>{selectedParty.lokSabhaSeats} / {selectedParty.rajyaSabhaSeats} Seats</strong>
              </div>
              <div className="civiq-card-cream" style={{ padding: "0.85rem" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>State Presence</div>
                <strong style={{ color: "var(--civiq-navy)", fontSize: "0.86rem" }}>{selectedParty.statesGoverned}</strong>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", gap: "0.75rem" }}>
              <Link href="/manifesto" className="btn-secondary btn-sm">
                <ParliamentIcon size={15} />
                <span>View Manifestos</span>
              </Link>
              <button type="button" className="btn-primary btn-sm" onClick={() => setSelectedParty(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
