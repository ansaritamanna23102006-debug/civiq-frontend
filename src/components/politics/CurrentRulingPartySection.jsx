"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ALL_CRP_MINISTERS,
  CRP_CABINET_MINISTERS,
  CRP_MINISTERS_OF_STATE,
  CRP_MOS_INDEPENDENT_CHARGE,
  CRP_PRIME_MINISTER,
  CRP_REVISION_NOTES,
  RULING_PARTY_DESIGNATION,
  RULING_PARTY_SOURCE_DOC,
} from "@/data/rulingPartyCouncilData";
import { CURRENT_GOVERNMENT, POLITICAL_PARTIES } from "@/data/politicsData";

const CATEGORY_TABS = [
  { id: "ALL", label: `All (${ALL_CRP_MINISTERS.length})` },
  { id: "PRIME_MINISTER", label: "Prime Minister (1)" },
  { id: "CABINET_MINISTER", label: `Cabinet Ministers (${CRP_CABINET_MINISTERS.length})` },
  {
    id: "MOS_INDEPENDENT_CHARGE",
    label: `MoS Independent Charge (${CRP_MOS_INDEPENDENT_CHARGE.length})`,
  },
  { id: "MINISTER_OF_STATE", label: `Ministers of State (${CRP_MINISTERS_OF_STATE.length})` },
];

export default function CurrentRulingPartySection({ compact = false }) {
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [portfolioSearch, setPortfolioSearch] = useState("");

  const bjpParty = useMemo(
    () => POLITICAL_PARTIES.find((p) => p.id === RULING_PARTY_DESIGNATION.partyId),
    []
  );

  const filteredMembers = useMemo(() => {
    const q = portfolioSearch.trim().toLowerCase();
    return ALL_CRP_MINISTERS.filter((member) => {
      const matchesCat = categoryFilter === "ALL" || member.category === categoryFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        member.name.toLowerCase().includes(q) ||
        member.categoryLabel.toLowerCase().includes(q) ||
        member.portfolios.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, portfolioSearch]);

  return (
    <section
      aria-labelledby="current-ruling-party-heading"
      style={{
        background: "#FFFFFF",
        border: "1px solid #E8DED2",
        borderTop: "4px solid #D7141E",
        borderRadius: 16,
        padding: compact ? "1.35rem" : "1.75rem",
        marginBottom: "2.5rem",
        boxShadow: "0 6px 24px rgba(23, 23, 23, 0.05)",
      }}
    >
      {/* Header & Mandatory Reporting Date Banner */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "1rem",
          paddingBottom: "1.15rem",
          borderBottom: "1px solid #E8DED2",
          marginBottom: "1.35rem",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.74rem",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#D7141E",
              marginBottom: "0.35rem",
            }}
          >
            <span>Union Governance &amp; Portfolio Record</span>
            <span style={{ color: "#E0A526" }}>&bull;</span>
            <span>{RULING_PARTY_DESIGNATION.effectiveTerm}</span>
          </div>
          <h2
            id="current-ruling-party-heading"
            style={{
              fontFamily: "var(--font-serif, Georgia, serif)",
              fontSize: compact ? "1.35rem" : "1.6rem",
              fontWeight: 700,
              color: "#171717",
              margin: 0,
            }}
          >
            Current Ruling Party of India — {RULING_PARTY_DESIGNATION.partyName} (
            {RULING_PARTY_DESIGNATION.abbreviation})
          </h2>
          <p style={{ fontSize: "0.9rem", color: "#71685F", marginTop: "0.4rem", maxWidth: 760 }}>
            {RULING_PARTY_SOURCE_DOC.attributionNotice} Portfolios remain specifically linked to
            the ruling party &amp; {RULING_PARTY_DESIGNATION.coalitionName} government without
            altering opposition or historical party records.
          </p>
        </div>

        <div
          style={{
            background: "#FFF9F1",
            border: "1px solid #E0A526",
            borderRadius: 12,
            padding: "0.75rem 1rem",
            maxWidth: 340,
          }}
        >
          <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#A80F16", textTransform: "uppercase" }}>
            Verified Reporting Date: {RULING_PARTY_SOURCE_DOC.displayDate}
          </div>
          <div style={{ fontSize: "0.8rem", color: "#171717", marginTop: "0.2rem", lineHeight: 1.45 }}>
            Source: <strong>{RULING_PARTY_SOURCE_DOC.filename}</strong> (
            {RULING_PARTY_SOURCE_DOC.totalPages} pages)
          </div>
        </div>
      </div>

      {/* Party Overview, Coalition vs Opposition Distinction, & Electoral Context */}
      <div className="grid-3" style={{ gap: "1rem", marginBottom: "1.5rem" }}>
        <div
          style={{
            background: "#FFF9F1",
            border: "1px solid #E8DED2",
            borderRadius: 12,
            padding: "1rem",
          }}
        >
          <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#D7141E", textTransform: "uppercase" }}>
            Leading Ruling Party (Profile: {RULING_PARTY_DESIGNATION.partyId.toUpperCase()})
          </div>
          <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#171717", marginTop: "0.3rem" }}>
            {RULING_PARTY_DESIGNATION.partyName} ({RULING_PARTY_DESIGNATION.abbreviation})
          </h3>
          <p style={{ fontSize: "0.83rem", color: "#71685F", marginTop: "0.35rem", lineHeight: 1.5 }}>
            Founded {bjpParty?.founded || "1980"} &bull; HQ: {bjpParty?.hq || "New Delhi"} &bull;{" "}
            {bjpParty?.lokSabhaSeats ?? 240} Lok Sabha / {bjpParty?.rajyaSabhaSeats ?? 96} Rajya Sabha seats
            (Perspective Prism Party Registry).
          </p>
          <div style={{ fontSize: "0.78rem", color: "#171717", marginTop: "0.45rem" }}>
            <strong>Leadership:</strong> {bjpParty?.leadership || "Jagat Prakash Nadda, Narendra Modi"}
          </div>
        </div>

        <div
          style={{
            background: "#FFF9F1",
            border: "1px solid #E8DED2",
            borderRadius: 12,
            padding: "1rem",
          }}
        >
          <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#8A5C00", textTransform: "uppercase" }}>
            Ruling Coalition &amp; Opposition Separation
          </div>
          <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#171717", marginTop: "0.3rem" }}>
            {RULING_PARTY_DESIGNATION.coalitionName}
          </h3>
          <p style={{ fontSize: "0.83rem", color: "#71685F", marginTop: "0.35rem", lineHeight: 1.5 }}>
            18th Lok Sabha Majority: <strong>{CURRENT_GOVERNMENT.governmentFormation.ndaSeats}</strong>{" "}
            NDA seats (vs <strong>{CURRENT_GOVERNMENT.governmentFormation.majorityMark}</strong> majority
            mark). Principal Opposition: <strong>INDIA Bloc ({CURRENT_GOVERNMENT.governmentFormation.indiaBlocSeats})</strong>.
          </p>
          <div style={{ fontSize: "0.76rem", color: "#71685F", marginTop: "0.4rem" }}>
            {RULING_PARTY_DESIGNATION.statusNote}
          </div>
        </div>

        <div
          style={{
            background: "#FFF9F1",
            border: "1px solid #E8DED2",
            borderRadius: 12,
            padding: "1rem",
          }}
        >
          <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#171717", textTransform: "uppercase" }}>
            Council of Ministers Summary (CRP.pdf)
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0.45rem",
              marginTop: "0.55rem",
              fontSize: "0.82rem",
            }}
          >
            <div>
              <strong style={{ color: "#D7141E", fontSize: "1.05rem" }}>1</strong>{" "}
              <span style={{ color: "#71685F" }}>Prime Minister</span>
            </div>
            <div>
              <strong style={{ color: "#D7141E", fontSize: "1.05rem" }}>
                {CRP_CABINET_MINISTERS.length}
              </strong>{" "}
              <span style={{ color: "#71685F" }}>Cabinet</span>
            </div>
            <div>
              <strong style={{ color: "#E0A526", fontSize: "1.05rem" }}>
                {CRP_MOS_INDEPENDENT_CHARGE.length}
              </strong>{" "}
              <span style={{ color: "#71685F" }}>MoS (Ind. Ch.)</span>
            </div>
            <div>
              <strong style={{ color: "#171717", fontSize: "1.05rem" }}>
                {CRP_MINISTERS_OF_STATE.length}
              </strong>{" "}
              <span style={{ color: "#71685F" }}>Ministers of State</span>
            </div>
          </div>
          <div style={{ fontSize: "0.77rem", color: "#71685F", marginTop: "0.5rem" }}>
            PM Charge: {CRP_PRIME_MINISTER.portfolios.slice(1, 4).join(", ")} (Page 1)
          </div>
        </div>
      </div>

      {/* Filter & Search Bar for Full 67-Member Council Roster */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.85rem",
          marginBottom: "1rem",
        }}
      >
        <div className="civiq-tabs" role="tablist" aria-label="Council of Ministers Categories">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={categoryFilter === tab.id}
              className={`civiq-tab ${categoryFilter === tab.id ? "active" : ""}`}
              onClick={() => setCategoryFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <input
          type="text"
          className="civiq-input"
          style={{ maxWidth: 300 }}
          placeholder="Search minister name or ministry..."
          aria-label="Search Union Council of Ministers"
          value={portfolioSearch}
          onChange={(e) => setPortfolioSearch(e.target.value)}
        />
      </div>

      {/* Extracted Council Table / Grid */}
      <div className="civiq-table-wrap civiq-table-fit" style={{ maxHeight: 440, overflowY: "auto", marginBottom: "1.35rem" }}>
        <table className="civiq-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>S.No</th>
              <th>Minister</th>
              <th>Allocated Portfolios (As on {RULING_PARTY_SOURCE_DOC.displayDate})</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {filteredMembers.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", color: "#71685F", padding: "1.25rem" }}>
                  No Council of Ministers entry matched your filter.
                </td>
              </tr>
            ) : (
              filteredMembers.map((member) => (
                <tr key={`${member.category}-${member.serialNo}-${member.name}`}>
                  <td>
                    <span
                      style={{
                        display: "inline-block",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        padding: "2px 8px",
                        borderRadius: 9999,
                        background:
                          member.category === "PRIME_MINISTER"
                            ? "#F9E9E7"
                            : member.category === "CABINET_MINISTER"
                              ? "#FFF9F1"
                              : "#F5EFE6",
                        color: member.category === "PRIME_MINISTER" ? "#D7141E" : "#171717",
                        border: "1px solid #E8DED2",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {member.categoryLabel}
                    </span>
                  </td>
                  <td>
                    <strong>{member.serialNo}</strong>
                  </td>
                  <td>
                    <strong style={{ color: "#171717" }}>{member.name}</strong>
                  </td>
                  <td style={{ fontSize: "0.86rem", color: "#171717" }}>
                    {member.portfolios.join("; ")}
                  </td>
                  <td style={{ fontSize: "0.78rem", color: "#71685F" }}>
                    {RULING_PARTY_SOURCE_DOC.filename} &bull; Page {member.page}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Document Notes, Scope Limitations & Attribution Links */}
      <div
        style={{
          background: "#FFF9F1",
          border: "1px solid #E8DED2",
          borderRadius: 12,
          padding: "1rem 1.15rem",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <div style={{ flex: "1 1 460px" }}>
          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#171717", textTransform: "uppercase", marginBottom: "0.35rem" }}>
            Document Revision Notes &amp; Scope Transparency ({RULING_PARTY_SOURCE_DOC.filename})
          </div>
          <ul style={{ margin: "0 0 0.5rem 1.1rem", fontSize: "0.81rem", color: "#71685F", lineHeight: 1.55 }}>
            {CRP_REVISION_NOTES.map((note) => (
              <li key={note.noteNumber}>
                {note.text} (Page {note.page})
              </li>
            ))}
            <li>{RULING_PARTY_SOURCE_DOC.scopeLimitations[1]}</li>
          </ul>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
          <a
            href={RULING_PARTY_SOURCE_DOC.publicPath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary btn-sm"
          >
            Inspect Original CRP.pdf
          </a>
          <Link href="/manifesto" className="btn-secondary btn-sm">
            Party Manifestos
          </Link>
        </div>
      </div>
    </section>
  );
}
