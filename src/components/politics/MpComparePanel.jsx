"use client";

import React, { useEffect, useState } from "react";
import { SectionHeading } from "@/components/UI";
import { SearchIcon } from "@/components/Icons";
import { fetchLokSabhaMps } from "@/services/politicsIntegrationService";

const DEFAULT_SEARCH = { A: "Narendra Modi", B: "Rae Bareli" };

function initials(name = "") {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function titleCase(str = "") {
  return str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
}

// One picker: searches all 543 Lok Sabha MPs (MyNeta affidavits) server-side.
function MpPicker({ slot, accent, selected, onSelect }) {
  const [query, setQuery] = useState(DEFAULT_SEARCH[slot]);
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setStatus("loading");
      fetchLokSabhaMps({ search: query, limit: 20 }, { signal: controller.signal })
        .then((data) => {
          const items = Array.isArray(data?.items) ? data.items : [];
          setResults(items);
          setStatus(items.length ? "ready" : "empty");
          if (!selected && items[0]) onSelect(items[0]);
        })
        .catch((err) => {
          if (err?.name !== "AbortError" && err?.code !== "ABORTED") setStatus("error");
        });
    }, 250); // debounce typing
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-run on query only
  }, [query]);

  return (
    <div className="civiq-card" style={{ border: `1px solid ${accent}` }}>
      <label htmlFor={`mp-search-${slot}`} className="civiq-badge civiq-badge-muted" style={{ marginBottom: "0.75rem" }}>
        MP {slot}
      </label>
      <div style={{ position: "relative", marginBottom: "0.6rem" }}>
        <span style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
          <SearchIcon size={14} />
        </span>
        <input
          id={`mp-search-${slot}`}
          type="search"
          className="civiq-input"
          style={{ paddingLeft: "1.95rem", fontSize: "0.88rem" }}
          placeholder="Name, constituency or party"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <select
        className="civiq-select"
        style={{ fontSize: "0.88rem", marginBottom: "1rem" }}
        aria-label={`Choose MP ${slot}`}
        value={selected?.slug || ""}
        disabled={status !== "ready"}
        onChange={(e) => onSelect(results.find((r) => r.slug === e.target.value) || null)}
      >
        {status === "loading" && <option value="">Searching…</option>}
        {status === "empty" && <option value="">No MP matches “{query}”</option>}
        {status === "error" && <option value="">Could not reach the MP directory. Try again.</option>}
        {status === "ready" &&
          results.map((r) => (
            <option key={r.slug} value={r.slug}>
              {r.name} — {titleCase(r.constituency)} ({r.party})
            </option>
          ))}
      </select>

      {selected && (
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.95rem", borderRadius: 12, background: "var(--civiq-cream)" }}>
          <div
            aria-hidden="true"
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: accent,
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {initials(selected.name)}
          </div>
          <div style={{ minWidth: 0 }}>
            <h2 className="civiq-h3" style={{ fontSize: "1.1rem" }}>{selected.name}</h2>
            <div style={{ fontSize: "0.85rem", color: "var(--civiq-text-muted)" }}>
              {titleCase(selected.constituency)}, {selected.stateOrUt}
            </div>
            <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--civiq-red)", marginTop: "0.2rem" }}>{selected.party}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MpComparePanel() {
  const [mpA, setMpA] = useState(null);
  const [mpB, setMpB] = useState(null);

  const rows =
    mpA && mpB
      ? [
          { label: "Party", a: mpA.party, b: mpB.party },
          { label: "State / UT", a: mpA.stateOrUt, b: mpB.stateOrUt },
          { label: "Constituency", a: titleCase(mpA.constituency), b: titleCase(mpB.constituency) },
          { label: "Education (declared)", a: mpA.education || "Not declared", b: mpB.education || "Not declared" },
          {
            label: "Criminal cases (declared)",
            a: `${mpA.declaredCriminalCases ?? "Not declared"}`,
            b: `${mpB.declaredCriminalCases ?? "Not declared"}`,
          },
          { label: "Elected", a: `${mpA.electionYear} Lok Sabha`, b: `${mpB.electionYear} Lok Sabha` },
        ]
      : [];

  return (
    <div>
      <div className="grid-2" style={{ marginBottom: "2.25rem" }}>
        <MpPicker slot="A" accent="var(--civiq-red)" selected={mpA} onSelect={setMpA} />
        <MpPicker slot="B" accent="var(--civiq-gold)" selected={mpB} onSelect={setMpB} />
      </div>

      <SectionHeading
        title="Side-by-side affidavit record"
        description="All 543 sitting Lok Sabha MPs, from their 2024 election affidavits. Declared cases are not convictions."
      />
      {rows.length ? (
        <div className="civiq-table-wrap">
          <table className="civiq-table">
            <thead>
              <tr>
                <th style={{ width: "26%" }}>Record</th>
                <th style={{ width: "37%", color: "var(--civiq-red)" }}>{mpA.name}</th>
                <th style={{ width: "37%", color: "#8A5D0B" }}>{mpB.name}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <td><strong style={{ color: "var(--civiq-charcoal)" }}>{row.label}</strong></td>
                  <td style={{ fontVariantNumeric: "tabular-nums" }}>{row.a}</td>
                  <td style={{ fontVariantNumeric: "tabular-nums" }}>{row.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p style={{ color: "var(--civiq-text-muted)" }}>Pick two MPs to compare their records.</p>
      )}
      <p style={{ fontSize: "0.8rem", color: "var(--civiq-text-muted)", marginTop: "0.9rem" }}>
        Source: MyNeta (ADR) election affidavit disclosures, 2024 Lok Sabha.
      </p>
    </div>
  );
}
