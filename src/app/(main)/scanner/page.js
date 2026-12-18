"use client";

import { useState } from "react";

const TAGS = ["Biography", "Legal records", "Assets", "Social links", "Public records"];

export default function ScannerPage() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("Biography");
  const [result, setResult] = useState(null);

  function handleSearch(e) {
    e.preventDefault();
    setResult({
      name: query.trim() || "Sample Public Figure",
      tag: activeTag,
    });
  }

  return (
    <section style={{ backgroundColor: "#FFFAF3", padding: "3.25rem 0 4.5rem" }}>
      <div className="civiq-container" style={{ maxWidth: 960 }}>
        <div style={{ marginBottom: "2rem" }}>
          <span className="civiq-badge civiq-badge-gold" style={{ marginBottom: "0.7rem" }}>
            Public Record Lookup (Sample)
          </span>
          <h1
            style={{
              fontFamily: '"Poppins", "Inter", sans-serif',
              fontSize: "clamp(1.9rem, 3.5vw, 2.65rem)",
              color: "#17181D",
              marginBottom: "0.6rem",
            }}
          >
            Search any public figure. See what&rsquo;s on record.
          </h1>
          <p style={{ color: "#5D6068", maxWidth: 560 }}>
            Type a name to preview biography, declared assets, court cases, and official links in one place.
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: "start" }}>
          <div className="civiq-card">
            <form onSubmit={handleSearch} style={{ display: "flex", gap: "0.6rem", marginBottom: "1rem" }}>
              <input
                type="text"
                className="civiq-input"
                placeholder="Enter a name"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit" className="btn-primary btn-sm" style={{ flexShrink: 0 }}>
                Search
              </button>
            </form>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    const trimmed = query.trim();
                    if (!trimmed || TAGS.includes(trimmed)) {
                      setQuery(tag);
                    }
                    setActiveTag(tag);
                    setResult({ name: !trimmed || TAGS.includes(trimmed) ? tag : trimmed, tag });
                  }}
                  className={`civiq-badge ${result && activeTag === tag ? "civiq-badge-red" : "civiq-badge-muted"}`}
                  style={{ cursor: "pointer" }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="civiq-card" style={{ minHeight: 165, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            {!result ? (
              <p style={{ textAlign: "center", color: "#5D6068", fontSize: "0.92rem" }}>
                Results appear here with a source for every line.
              </p>
            ) : (
              <div>
                <h2 style={{ fontFamily: '"Poppins", "Inter", sans-serif', fontSize: "1.15rem", marginBottom: "0.4rem" }}>
                  {result.name} &mdash; {result.tag} (Sample)
                </h2>
                <p style={{ fontSize: "0.88rem", color: "#5D6068", marginBottom: "0.6rem" }}>
                  Illustrative placeholder preview: verified records cite Election Commission affidavits, parliamentary logs, or court registries.
                </p>
                <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "#D7141E" }}>
                  Source format: Official Affidavit / Public Registry
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
