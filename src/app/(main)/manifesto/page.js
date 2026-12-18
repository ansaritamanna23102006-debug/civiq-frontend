"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PageHeader, SectionHeading } from "@/components/UI";
import { HorizontalProgressList } from "@/components/Charts";
import { ArrowRightIcon, CloseIcon, SearchIcon } from "@/components/Icons";
import { MANIFESTO_CATEGORIES, MANIFESTOS_DATA } from "@/data/accountabilityData";

export default function ManifestoPage() {
  const [partyFilter, setPartyFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  const parties = ["All", "BJP (NDA)", "INC (INDIA)", "AAP", "DMK", "SP"];
  const years = ["All", "2024", "2019"];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MANIFESTOS_DATA.filter((m) => {
      const pMatch = partyFilter === "All" || m.party === partyFilter;
      const yMatch = yearFilter === "All" || m.year === yearFilter;
      const cMatch = categoryFilter === "All" || m.category === categoryFilter;
      const qMatch =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.party.toLowerCase().includes(q);
      return pMatch && yMatch && cMatch && qMatch;
    });
  }, [partyFilter, yearFilter, categoryFilter, search]);

  const priorityComparison = [
    { label: "BJP (NDA) — Infrastructure & Manufacturing Focus", value: 92, display: "92 / 100", color: "#D7141E" },
    { label: "INC (INDIA) — Employment & Welfare Guarantee Focus", value: 91, display: "91 / 100", color: "#E0A526" },
    { label: "AAP — Public Schooling & Primary Clinics Focus", value: 90, display: "90 / 100", color: "#171717" },
    { label: "DMK — Social Entitlements & STEM Grants Focus", value: 88, display: "88 / 100", color: "#157F3D" },
  ];

  const issueMatrixRows = useMemo(() => {
    const categories = Array.from(new Set(MANIFESTOS_DATA.map((m) => m.category))).slice(0, 5);
    const matrixParties = ["BJP (NDA)", "INC (INDIA)", "AAP", "DMK"];
    return categories.map((cat) => {
      const cells = {};
      for (const p of matrixParties) {
        const found = MANIFESTOS_DATA.find((m) => m.category === cat && m.party === p);
        cells[p] = found ? found.title : "—";
      }
      return { category: cat, cells };
    });
  }, []);

  return (
    <div>
      <PageHeader
        kicker="Policy & Manifesto Library"
        title="Political Manifestos Archive"
        description="Search election manifestos by political party, election year, and nine core policy categories — and compare stated party priorities neutrally."
        badge={
          <span className="illustrative-note">
            Curated policy pledges for educational comparison &bull; Equal visual weight across parties
          </span>
        }
        actions={
          <Link href="/promises" className="btn-primary btn-sm">
            <span>Track Promise Delivery</span>
            <ArrowRightIcon size={14} />
          </Link>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
        {/* Filters */}
        <div className="civiq-card" style={{ marginBottom: "1.75rem", padding: "1.25rem" }}>
          <div className="grid-3" style={{ gap: "1rem", marginBottom: "1rem" }}>
            <div>
              <label htmlFor="man-search" style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", display: "block", marginBottom: "0.35rem" }}>
                Search Manifestos
              </label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
                  <SearchIcon size={15} />
                </span>
                <input
                  id="man-search"
                  type="text"
                  className="civiq-input"
                  style={{ paddingLeft: "2.1rem" }}
                  placeholder="Keyword, scheme, or policy..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label htmlFor="man-party" style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", display: "block", marginBottom: "0.35rem" }}>
                Political Party
              </label>
              <select id="man-party" className="civiq-select" value={partyFilter} onChange={(e) => setPartyFilter(e.target.value)}>
                {parties.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="man-year" style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", display: "block", marginBottom: "0.35rem" }}>
                Election Year
              </label>
              <select id="man-year" className="civiq-select" value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
                {years.map((y) => (
                  <option key={y} value={y}>{y === "All" ? "All Election Years" : y}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
            {MANIFESTO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`civiq-badge ${categoryFilter === cat ? "civiq-badge-red" : "civiq-badge-muted"}`}
                style={{ cursor: "pointer" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Manifesto Cards */}
        <SectionHeading
          kicker="Policy Commitments"
          title={`Manifesto Proposals (${filtered.length})`}
        />

        {filtered.length === 0 ? (
          <div className="civiq-card" style={{ textAlign: "center", color: "var(--civiq-text-muted)", marginBottom: "2.5rem" }}>
            No manifesto entries match your current filter combination.
          </div>
        ) : (
          <div className="grid-3" style={{ marginBottom: "3rem" }}>
            {filtered.map((item) => (
              <div key={item.id} className="civiq-card civiq-card-hover" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                    <span className="civiq-badge civiq-badge-navy">{item.party}</span>
                    <span className="civiq-badge civiq-badge-gold">{item.year} &bull; {item.category}</span>
                  </div>
                  <h3 className="civiq-h3" style={{ marginBottom: "0.45rem" }}>{item.title}</h3>
                  <p style={{ fontSize: "0.87rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>{item.summary}</p>
                </div>

                <div style={{ paddingTop: "0.75rem", borderTop: "1px solid #F1ECE4", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>
                    Manifesto Weight: <strong style={{ color: "var(--civiq-navy)" }}>{item.priorityScore}/100</strong>
                  </span>
                  <button type="button" className="btn-secondary btn-sm" onClick={() => setSelectedItem(item)}>
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Compare Party Priorities */}
        <div className="civiq-card" style={{ marginBottom: "2rem" }}>
          <h3 className="civiq-h3" style={{ marginBottom: "0.35rem" }}>Compare Party Manifesto Emphasis (Illustrative)</h3>
          <p style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)", marginBottom: "1.25rem" }}>
            Relative emphasis score across flagship manifesto themes in 2024 national &amp; regional platforms.
          </p>
          <HorizontalProgressList items={priorityComparison} maxOverride={100} />
        </div>

        {/* Side-by-Side Issue Comparison Matrix */}
        <SectionHeading
          kicker="Neutral Policy Matrix"
          title="Side-by-Side Issue Comparison Matrix"
          description="Equal-weight comparison of stated manifesto proposals by policy category across major parties."
        />
        <div className="civiq-table-wrap">
          <table className="civiq-table">
            <thead>
              <tr>
                <th>Policy Category</th>
                <th>BJP (NDA)</th>
                <th>INC (INDIA)</th>
                <th>AAP</th>
                <th>DMK</th>
              </tr>
            </thead>
            <tbody>
              {issueMatrixRows.map((row) => (
                <tr key={row.category}>
                  <td><strong style={{ color: "var(--civiq-red)" }}>{row.category}</strong></td>
                  <td>{row.cells["BJP (NDA)"]}</td>
                  <td>{row.cells["INC (INDIA)"]}</td>
                  <td>{row.cells["AAP"]}</td>
                  <td>{row.cells["DMK"]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedItem && (
        <div className="civiq-modal-backdrop" onClick={() => setSelectedItem(null)} role="dialog" aria-modal="true">
          <div className="civiq-modal-box" onClick={(e) => e.stopPropagation()} style={{ padding: "1.75rem", maxWidth: 540 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.9rem" }}>
              <span className="civiq-badge civiq-badge-navy">{selectedItem.party} &bull; {selectedItem.year}</span>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid var(--civiq-border)", background: "var(--civiq-cream)", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
              >
                <CloseIcon size={15} />
              </button>
            </div>
            <h3 className="civiq-h3" style={{ fontSize: "1.3rem", marginBottom: "0.5rem" }}>{selectedItem.title}</h3>
            <div style={{ marginBottom: "0.85rem" }}>
              <span className="civiq-badge civiq-badge-gold">{selectedItem.category}</span>
            </div>
            <p style={{ fontSize: "0.94rem", color: "var(--civiq-text)", lineHeight: 1.65, marginBottom: "1.25rem" }}>
              {selectedItem.summary}
            </p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Link href="/promises" className="btn-secondary btn-sm">Check Implementation</Link>
              <button type="button" className="btn-primary btn-sm" onClick={() => setSelectedItem(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
