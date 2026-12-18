"use client";

import { useState } from "react";
import Link from "next/link";

const SAMPLE_CLAIMS = [
  {
    id: "c1",
    verdict: "False",
    badgeClass: "civiq-badge-red",
    claim: "Sample: a growth figure quoted in a speech",
    explanation: "Compared with the official national accounts release.",
    source: "MoSPI National Accounts (Sample)",
  },
  {
    id: "c2",
    verdict: "True",
    badgeClass: "civiq-badge-green",
    claim: "Sample: a city's air quality reading",
    explanation: "Matches the pollution board's published monitor data.",
    source: "CPCB Continuous Air Quality Log (Sample)",
  },
  {
    id: "c3",
    verdict: "Partial",
    badgeClass: "civiq-badge-gold",
    claim: "Sample: a claim about a delayed policy",
    explanation: "Correct on timing, missing context on the cause.",
    source: "Gazette & Ministry Notification (Sample)",
  },
];

export default function FactCheckPage() {
  const [filter, setFilter] = useState("All");
  const [claimText, setClaimText] = useState("");
  const [submittedMsg, setSubmittedMsg] = useState("");

  const visibleClaims =
    filter === "All" ? SAMPLE_CLAIMS : SAMPLE_CLAIMS.filter((item) => item.verdict === filter);

  function handleCheckSubmit(e) {
    e.preventDefault();
    const val = claimText.trim();
    if (!val) {
      setSubmittedMsg("Enter a statement above to preview how CIVIQ logs a claim.");
      return;
    }
    setSubmittedMsg(`Recorded sample check for "${val}". Live verification connects to primary source archives.`);
    setClaimText("");
  }

  return (
    <section style={{ backgroundColor: "#FFFAF3", padding: "3.25rem 0 4.5rem" }}>
      <div className="civiq-container" style={{ maxWidth: 960 }}>
        <div style={{ marginBottom: "2rem" }}>
          <span className="civiq-badge civiq-badge-gold" style={{ marginBottom: "0.7rem" }}>
            Illustrative Sample Verdicts
          </span>
          <h1
            style={{
              fontFamily: '"Poppins", "Inter", sans-serif',
              fontSize: "clamp(1.9rem, 3.5vw, 2.65rem)",
              color: "#17181D",
              marginBottom: "0.6rem",
            }}
          >
            Verify claims. Stop misinformation.
          </h1>
          <p style={{ color: "#5D6068", maxWidth: 560 }}>
            Paste a statement or browse recent sample checks. Each verdict links to the public record behind it.
          </p>
        </div>

        <form
          onSubmit={handleCheckSubmit}
          className="civiq-card"
          style={{ marginBottom: "1.75rem", display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}
        >
          <input
            type="text"
            className="civiq-input"
            style={{ flex: "1 1 260px" }}
            placeholder="Paste a statement or statistic to preview..."
            value={claimText}
            onChange={(e) => setClaimText(e.target.value)}
          />
          <button type="submit" className="btn-primary btn-sm">
            Check Statement
          </button>
          {submittedMsg && (
            <p style={{ width: "100%", fontSize: "0.86rem", color: "#17181D", fontWeight: 500 }}>
              {submittedMsg}
            </p>
          )}
        </form>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.25rem" }}>
          {["All", "False", "True", "Partial"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`civiq-badge ${filter === tab ? "civiq-badge-red" : "civiq-badge-muted"}`}
              style={{ cursor: "pointer" }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem", marginBottom: "2rem" }}>
          {visibleClaims.map((item) => (
            <article key={item.id} className="civiq-card" style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "flex-start" }}>
              <span className={`civiq-badge ${item.badgeClass}`} style={{ minWidth: 74, justifyContent: "center" }}>
                {item.verdict}
              </span>
              <div style={{ flex: 1, minWidth: 220 }}>
                <strong style={{ display: "block", fontSize: "1rem", color: "#17181D", marginBottom: "0.2rem" }}>
                  {item.claim}
                </strong>
                <p style={{ fontSize: "0.88rem", color: "#5D6068", marginBottom: "0.35rem" }}>
                  {item.explanation}
                </p>
                <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "#D7141E" }}>
                  Source format: {item.source}
                </span>
              </div>
            </article>
          ))}
        </div>

        <Link href="/sources" className="btn-secondary btn-sm">
          Read Methodology &amp; Sources
        </Link>
      </div>
    </section>
  );
}
