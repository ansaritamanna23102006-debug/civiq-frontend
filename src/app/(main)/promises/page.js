"use client";

import React, { useMemo, useState } from "react";
import { PageHeader, SectionHeading, StatusBadge } from "@/components/UI";
import { SearchIcon } from "@/components/Icons";
import { PROMISES_DATA } from "@/data/accountabilityData";

const STATUS_OPTIONS = [
  "All",
  "Completed",
  "Partially Completed",
  "In Progress",
  "Not Completed",
  "Insufficient Evidence",
];

export default function PromisesPage() {
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [search, setSearch] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(PROMISES_DATA.map((p) => p.category)))],
    []
  );

  const stats = useMemo(() => {
    const count = (s) => PROMISES_DATA.filter((p) => p.status === s).length;
    return [
      { label: "Total Promises", value: PROMISES_DATA.length, badge: "civiq-badge-navy" },
      { label: "Completed", value: count("Completed"), badge: "civiq-badge-green" },
      { label: "Partially Completed", value: count("Partially Completed"), badge: "civiq-badge-gold" },
      { label: "In Progress", value: count("In Progress"), badge: "civiq-badge-navy" },
      { label: "Not Completed", value: count("Not Completed"), badge: "civiq-badge-red" },
      { label: "Insufficient Evidence", value: count("Insufficient Evidence"), badge: "civiq-badge-muted" },
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PROMISES_DATA.filter((item) => {
      const sMatch = statusFilter === "All" || item.status === statusFilter;
      const cMatch = categoryFilter === "All" || item.category === categoryFilter;
      const qMatch =
        !q ||
        item.promise.toLowerCase().includes(q) ||
        item.party.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.evidence.toLowerCase().includes(q);
      return sMatch && cMatch && qMatch;
    });
  }, [statusFilter, categoryFilter, search]);

  return (
    <div>
      <PageHeader
        kicker="Accountability & Evidence"
        title="Promises Made. Progress Measured."
        description="Track political commitments against documented policy implementation, legislative outcomes, and independent verification dates."
        badge={
          <span className="illustrative-note">
            Illustrative verification tracker &bull; Neutral status indicators
          </span>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
        {/* 6 Status Summary Cards */}
        <div className="grid-6" style={{ marginBottom: "2rem" }}>
          {stats.map((s) => (
            <div key={s.label} className="civiq-card" style={{ padding: "1.1rem", textAlign: "center" }}>
              <div style={{ fontSize: "1.7rem", fontWeight: 900, color: "var(--civiq-navy)" }}>{s.value}</div>
              <div style={{ marginTop: "0.35rem" }}>
                <span className={`civiq-badge ${s.badge}`} style={{ fontSize: "0.72rem" }}>{s.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="civiq-card" style={{ marginBottom: "2rem", padding: "1.2rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center", justifyContent: "space-between", marginBottom: "0.9rem" }}>
            <div style={{ position: "relative", flex: "1 1 280px", maxWidth: 420 }}>
              <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
                <SearchIcon size={15} />
              </span>
              <input
                type="text"
                className="civiq-input"
                style={{ paddingLeft: "2.1rem" }}
                placeholder="Search promises, party, or evidence..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <label htmlFor="prom-cat" style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>Category:</label>
              <select
                id="prom-cat"
                className="civiq-select"
                style={{ width: "auto", minWidth: 170 }}
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
            {STATUS_OPTIONS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`civiq-badge ${statusFilter === st ? "civiq-badge-red" : "civiq-badge-muted"}`}
                style={{ cursor: "pointer" }}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Promise Cards */}
        <SectionHeading
          kicker="Verification Ledger"
          title={`Tracked Commitments (${filtered.length})`}
        />

        <div className="grid-2">
          {filtered.map((item) => (
            <div key={item.id} className="civiq-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
              <div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                  <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                    <span className="civiq-badge civiq-badge-navy">{item.party}</span>
                    <span className="civiq-badge civiq-badge-gold">{item.year} &bull; {item.category}</span>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <h3 className="civiq-h3" style={{ marginBottom: "0.45rem" }}>{item.promise}</h3>
                <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.55, marginBottom: "0.85rem" }}>
                  {item.description}
                </p>

                <div style={{ padding: "0.85rem", borderRadius: 10, background: "var(--civiq-cream)", border: "1px solid var(--civiq-border)" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", color: "var(--civiq-navy)", marginBottom: "0.2rem" }}>
                    Evidence &amp; Public Record
                  </div>
                  <p style={{ fontSize: "0.84rem", color: "var(--civiq-text)" }}>{item.evidence}</p>
                </div>
              </div>

              <div style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)", fontWeight: 600, display: "flex", justifyContent: "space-between", borderTop: "1px solid #F1ECE4", paddingTop: "0.65rem" }}>
                <span>Last Verification Date:</span>
                <strong style={{ color: "var(--civiq-navy)" }}>{item.verifiedDate}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
