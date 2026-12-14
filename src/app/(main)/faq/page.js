"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/UI";
import { ChevronDownIcon, SearchIcon } from "@/components/Icons";
import { FAQ_ITEMS } from "@/data/accountabilityData";

const FAQ_CATEGORIES = [
  "All",
  "About CIVIQ",
  "Indian Constitution",
  "Indian Politics",
  "Government",
  "Economy",
  "Rankings",
  "Data Sources",
  "Website Usage",
];

export default function FAQPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openIdx, setOpenIdx] = useState(0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const cMatch = category === "All" || item.category === category;
      const qMatch =
        !q ||
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return cMatch && qMatch;
    });
  }, [category, search]);

  return (
    <div>
      <PageHeader
        kicker="Help & Methodology"
        title="Frequently Asked Questions"
        description="Answers on CIVIQ's non-partisan principles, data sources, constitutional modules, parliamentary structure, and platform navigation."
        actions={
          <Link href="/assistant" className="btn-primary btn-sm">
            Ask CIVIQ Assistant
          </Link>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2rem", paddingBottom: "4rem", maxWidth: 960 }}>
        {/* Search & Category Filter */}
        <div className="civiq-card" style={{ marginBottom: "1.75rem", padding: "1.25rem" }}>
          <div style={{ position: "relative", marginBottom: "1rem" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
              <SearchIcon size={16} />
            </span>
            <input
              type="text"
              className="civiq-input"
              style={{ paddingLeft: "2.35rem" }}
              placeholder="Search questions across Constitution, Politics, Economy, Sources..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`civiq-badge ${category === cat ? "civiq-badge-red" : "civiq-badge-muted"}`}
                style={{ cursor: "pointer" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        {filtered.length === 0 ? (
          <div className="civiq-card" style={{ textAlign: "center", color: "var(--civiq-text-muted)" }}>
            No questions match &ldquo;{search}&rdquo;. Try clearing your search or switching category.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {filtered.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="civiq-card"
                  style={{
                    padding: 0,
                    overflow: "hidden",
                    borderColor: isOpen ? "var(--civiq-red)" : "var(--civiq-border)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "1.15rem 1.35rem",
                      background: isOpen ? "var(--civiq-offwhite)" : "var(--civiq-white)",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "1rem",
                    }}
                  >
                    <div>
                      <span className="civiq-badge civiq-badge-gold" style={{ fontSize: "0.7rem", marginBottom: "0.35rem" }}>
                        {item.category}
                      </span>
                      <div style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--civiq-navy)" }}>{item.q}</div>
                    </div>
                    <span style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s ease", color: "var(--civiq-navy)" }}>
                      <ChevronDownIcon size={18} />
                    </span>
                  </button>

                  {isOpen && (
                    <div style={{ padding: "0 1.35rem 1.25rem", borderTop: "1px solid #F1ECE4" }}>
                      <p style={{ marginTop: "0.85rem", fontSize: "0.94rem", color: "var(--civiq-text)", lineHeight: 1.68 }}>
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
