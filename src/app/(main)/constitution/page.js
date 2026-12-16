"use client";

import React, { useState } from "react";
import { SectionHeading } from "@/components/UI";
import { ChevronDownIcon } from "@/components/Icons";
import { CONSTITUTION_SECTIONS } from "@/data/constitutionData";
import ConstitutionBookReader from "../constitution-book/ConstitutionBookReader";

export default function ConstitutionPage() {
  const [expandedId, setExpandedId] = useState("preamble");

  return (
    <div>
      {/* Interactive Hardcover Constitution Book placed directly at the start of Constitution & Rights */}
      <ConstitutionBookReader embedded />

      <div id="pillars-and-provisions" className="civiq-container" style={{ paddingTop: "1.5rem", paddingBottom: "4rem" }}>
        {/* Quick Navigation Chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
          {CONSTITUTION_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                setExpandedId(sec.id);
                document.getElementById(sec.id)?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className={`civiq-badge ${expandedId === sec.id ? "civiq-badge-red" : "civiq-badge-muted"}`}
              style={{ cursor: "pointer", padding: "0.38rem 0.85rem" }}
            >
              {sec.title.split("(")[0].trim()}
            </button>
          ))}
        </div>

        <SectionHeading
          kicker="Structured Reference"
          title="Pillars & Provisions"
          description="Select any section below to expand key constitutional highlights and citizen takeaways."
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {CONSTITUTION_SECTIONS.map((sec, idx) => {
            const isOpen = expandedId === sec.id;
            return (
              <div
                id={sec.id}
                key={sec.id}
                className="civiq-card"
                style={{
                  padding: 0,
                  overflow: "hidden",
                  borderColor: isOpen ? "var(--civiq-red)" : "var(--civiq-border)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : sec.id)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "1.25rem 1.4rem",
                    background: isOpen ? "var(--civiq-offwhite)" : "var(--civiq-white)",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
                    <span
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "8px",
                        background: isOpen ? "var(--civiq-red)" : "var(--civiq-cream)",
                        color: isOpen ? "#FFF" : "var(--civiq-navy)",
                        fontWeight: 800,
                        fontSize: "0.85rem",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="civiq-h3">{sec.title}</h3>
                      {!isOpen && (
                        <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", marginTop: "0.15rem" }}>
                          {sec.summary.slice(0, 115)}...
                        </p>
                      )}
                    </div>
                  </div>
                  <span style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s ease", color: "var(--civiq-navy)" }}>
                    <ChevronDownIcon size={18} />
                  </span>
                </button>

                {isOpen && (
                  <div style={{ padding: "0 1.4rem 1.4rem", borderTop: "1px solid #F1ECE4" }}>
                    <p style={{ marginTop: "1rem", fontSize: "0.97rem", color: "var(--civiq-text)", lineHeight: 1.7 }}>
                      {sec.summary}
                    </p>
                    <div style={{ marginTop: "1rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "0.65rem" }}>
                      {sec.highlights.map((h) => (
                        <div
                          key={h}
                          style={{
                            padding: "0.7rem 0.9rem",
                            borderRadius: "10px",
                            background: "var(--civiq-cream)",
                            border: "1px solid var(--civiq-border)",
                            fontSize: "0.86rem",
                            fontWeight: 600,
                            color: "var(--civiq-navy)",
                          }}
                        >
                          {h}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
