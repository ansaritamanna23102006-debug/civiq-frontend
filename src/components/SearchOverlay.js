"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CloseIcon, SearchIcon, ArrowRightIcon } from "./Icons";

const SEARCH_INDEX = [
  { title: "National Intelligence Dashboard", category: "Analytics", href: "/dashboard", desc: "GDP growth, population, inflation, AQI, healthcare & state-wise metrics." },
  { title: "Constitution of India", category: "Civic Education", href: "/constitution", desc: "Preamble, Fundamental Rights, Duties, DPSP, Amendments, Parliament & Judiciary." },
  { title: "Digital Constitution Book", category: "Reader", href: "/constitution-book", desc: "Read Parts, Articles & Schedules with original text and simplified explanations." },
  { title: "History of India (1947–2026)", category: "Timeline", href: "/history", desc: "Interactive timeline since independence: events, Prime Ministers & reforms." },
  { title: "Current Ruling Government", category: "Government", href: "/ruling-pm", desc: "Prime Minister profile, Union Cabinet, Opposition & Lok Sabha/Rajya Sabha seats." },
  { title: "Political Parties Directory", category: "Politics", href: "/politics", desc: "National & regional parties, alliances, leadership & election history." },
  { title: "Politician Comparison", category: "Accountability", href: "/comparison", desc: "Side-by-side comparison of education, assets, attendance & public records." },
  { title: "Interactive India Map", category: "States & UTs", href: "/map", desc: "Select any Indian state for capital, CM, GDP, literacy, seats & development." },
  { title: "Political Manifestos Library", category: "Manifestos", href: "/manifesto", desc: "Search and compare party priorities across 9 key policy categories." },
  { title: "Election Promises Tracker", category: "Accountability", href: "/promises", desc: "Track completion status, verification evidence & dates of election promises." },
  { title: "Where Does India Stand? (Rankings)", category: "Global Rankings", href: "/ranking", desc: "India's global position across economy, HDI, innovation, health & education." },
  { title: "Frequently Asked Questions", category: "Help", href: "/faq", desc: "Answers on CIVIQ methodology, Indian democracy, data sources & Constitution." },
  { title: "CIVIQ Civic Assistant", category: "Interactive UI", href: "/assistant", desc: "Ask questions about Parliament, GDP, Constitution & civic metrics." },
  { title: "Article 21 – Right to Life & Personal Liberty", category: "Constitution", href: "/constitution-book", desc: "Fundamental Right guaranteeing protection of life and personal liberty." },
  { title: "1991 Economic Liberalisation", category: "History", href: "/history", desc: "Major structural reforms opening India's economy to global markets." },
  { title: "Maharashtra State Profile", category: "India Map", href: "/map", desc: "Mumbai capital, state GDP, Lok Sabha seats & development indicators." },
  { title: "Uttar Pradesh State Profile", category: "India Map", href: "/map", desc: "Lucknow capital, population, 80 Lok Sabha seats & key indicators." },
  { title: "Tamil Nadu State Profile", category: "India Map", href: "/map", desc: "Chennai capital, healthcare & education leadership metrics." },
];

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape" && isOpen) onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_INDEX.slice(0, 7);
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="civiq-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search CIVIQ">
      <div className="civiq-modal-box" onClick={(e) => e.stopPropagation()} style={{ padding: "1.25rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", paddingBottom: "0.9rem", borderBottom: "1px solid var(--civiq-border)" }}>
          <span style={{ color: "var(--civiq-red)", display: "flex" }}>
            <SearchIcon size={20} />
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search CIVIQ: Constitution, Dashboard, States, Promises, Politicians..."
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: "1rem",
              background: "transparent",
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            style={{
              border: "1px solid var(--civiq-border)",
              background: "var(--civiq-cream)",
              borderRadius: "8px",
              width: 34,
              height: 34,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div style={{ marginTop: "0.9rem", display: "flex", flexDirection: "column", gap: "0.4rem", maxHeight: "55vh", overflowY: "auto" }}>
          <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--civiq-text-muted)", padding: "0 0.4rem 0.25rem" }}>
            {query.trim() ? `${results.length} matching records` : "Quick Navigation"}
          </div>

          {results.length === 0 ? (
            <div style={{ padding: "2rem 1rem", textAlign: "center", color: "var(--civiq-text-muted)" }}>
              No matches found for &ldquo;{query}&rdquo;. Try searching for Dashboard, Constitution, Map, or Promises.
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={`${item.href}-${item.title}`}
                href={item.href}
                onClick={onClose}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                  padding: "0.75rem 0.85rem",
                  borderRadius: "10px",
                  border: "1px solid transparent",
                  transition: "background-color 0.15s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--civiq-cream)";
                  e.currentTarget.style.borderColor = "var(--civiq-border)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.borderColor = "transparent";
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "0.15rem" }}>
                    <strong style={{ fontSize: "0.95rem", color: "var(--civiq-navy)" }}>{item.title}</strong>
                    <span className="civiq-badge civiq-badge-muted" style={{ fontSize: "0.7rem", padding: "0.14rem 0.55rem" }}>
                      {item.category}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.82rem", color: "var(--civiq-text-muted)" }}>{item.desc}</p>
                </div>
                <span style={{ color: "var(--civiq-red)", flexShrink: 0 }}>
                  <ArrowRightIcon size={16} />
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
