"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/UI";
import { ArrowRightIcon, BookmarkIcon, SearchIcon } from "@/components/Icons";
import { CONSTITUTION_BOOK_PARTS, CONSTITUTION_SCHEDULES } from "@/data/constitutionData";

export default function ConstitutionBookPage() {
  const allArticles = useMemo(
    () =>
      CONSTITUTION_BOOK_PARTS.flatMap((part) =>
        part.articles.map((art) => ({
          ...art,
          partId: part.partId,
          partLabel: part.partLabel,
          partTitle: part.partTitle,
        }))
      ),
    []
  );

  const [selectedId, setSelectedId] = useState(allArticles[0].id);
  const [sidebarMode, setSidebarMode] = useState("parts"); // "parts" | "schedules" | "bookmarks"
  const [searchTerm, setSearchTerm] = useState("");
  const [bookmarks, setBookmarks] = useState(["art-21"]);
  const [readIds, setReadIds] = useState([allArticles[0].id]);
  const [fontScale, setFontScale] = useState(1);

  const currentIndex = allArticles.findIndex((a) => a.id === selectedId);
  const currentArticle = allArticles[currentIndex] || allArticles[0];

  const selectArticle = (id) => {
    setSelectedId(id);
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const toggleBookmark = (id) => {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]));
  };

  const filteredParts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return CONSTITUTION_BOOK_PARTS;
    return CONSTITUTION_BOOK_PARTS.map((part) => ({
      ...part,
      articles: part.articles.filter(
        (a) =>
          a.number.toLowerCase().includes(q) ||
          a.title.toLowerCase().includes(q) ||
          a.simplifiedExplanation.toLowerCase().includes(q)
      ),
    })).filter((p) => p.articles.length > 0);
  }, [searchTerm]);

  const progressPct = Math.round((readIds.length / allArticles.length) * 100);

  return (
    <div>
      <PageHeader
        kicker="Digital Civic Reader"
        title="Constitution of India — Interactive Book"
        description="Read foundational constitutional text alongside plain-language civic commentary, Schedules reference, search, and personal bookmarks."
        badge={
          <span className="illustrative-note">
            Representative curated Articles shown; excerpted placeholder notes indicated where unabridged Gazette text is omitted
          </span>
        }
        actions={
          <Link href="/constitution" className="btn-secondary btn-sm">
            <span>Back to Overview</span>
          </Link>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
        {/* Reading Progress Bar */}
        <div
          className="civiq-card"
          style={{
            marginBottom: "1.5rem",
            padding: "0.95rem 1.25rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span className="civiq-badge civiq-badge-navy">Reading Progress</span>
            <strong style={{ fontSize: "0.92rem", color: "var(--civiq-navy)" }}>
              {readIds.length} of {allArticles.length} curated sections read ({progressPct}%)
            </strong>
          </div>
          <div style={{ flex: 1, minWidth: 200, maxWidth: 360, height: 8, borderRadius: 999, background: "#EFE9E0", overflow: "hidden" }}>
            <div style={{ width: `${progressPct}%`, height: "100%", background: "var(--civiq-red)", transition: "width 0.3s ease" }} />
          </div>
        </div>

        <div className="book-layout">
          {/* Sidebar */}
          <aside className="book-sidebar">
            <div style={{ position: "relative", marginBottom: "0.85rem" }}>
              <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
                <SearchIcon size={15} />
              </span>
              <input
                type="text"
                className="civiq-input"
                style={{ paddingLeft: "2.1rem", fontSize: "0.86rem" }}
                placeholder="Search Articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="civiq-tabs" style={{ width: "100%", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", marginBottom: "1rem" }}>
              {[
                { id: "parts", label: "Parts" },
                { id: "schedules", label: "Schedules" },
                { id: "bookmarks", label: `Saved (${bookmarks.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`civiq-tab ${sidebarMode === t.id ? "active" : ""}`}
                  style={{ padding: "0.45rem 0.4rem", fontSize: "0.78rem" }}
                  onClick={() => setSidebarMode(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {sidebarMode === "parts" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {filteredParts.length === 0 ? (
                  <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", padding: "0.5rem" }}>
                    No articles match &ldquo;{searchTerm}&rdquo;.
                  </p>
                ) : (
                  filteredParts.map((part) => (
                    <div key={part.partId}>
                      <div style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--civiq-red)", marginBottom: "0.35rem" }}>
                        {part.partLabel} &bull; {part.partTitle}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        {part.articles.map((art) => {
                          const active = art.id === currentArticle.id;
                          return (
                            <button
                              key={art.id}
                              type="button"
                              onClick={() => selectArticle(art.id)}
                              style={{
                                textAlign: "left",
                                padding: "0.55rem 0.7rem",
                                borderRadius: "8px",
                                border: active ? "1px solid #f0c2c5" : "1px solid transparent",
                                background: active ? "var(--civiq-red-soft)" : "transparent",
                                color: active ? "var(--civiq-red-deep)" : "var(--civiq-navy)",
                                cursor: "pointer",
                                fontSize: "0.84rem",
                                fontWeight: active ? 700 : 600,
                              }}
                            >
                              <div>{art.number}</div>
                              <div style={{ fontSize: "0.76rem", color: "var(--civiq-text-muted)", fontWeight: 500 }}>
                                {art.title}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {sidebarMode === "schedules" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                {CONSTITUTION_SCHEDULES.map((sch) => (
                  <div
                    key={sch.number}
                    style={{
                      padding: "0.65rem 0.75rem",
                      borderRadius: "8px",
                      background: "var(--civiq-cream)",
                      border: "1px solid var(--civiq-border)",
                    }}
                  >
                    <strong style={{ fontSize: "0.8rem", color: "var(--civiq-red)", display: "block" }}>{sch.number}</strong>
                    <span style={{ fontSize: "0.8rem", color: "var(--civiq-navy)" }}>{sch.title}</span>
                  </div>
                ))}
              </div>
            )}

            {sidebarMode === "bookmarks" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                {bookmarks.length === 0 ? (
                  <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)" }}>
                    Click the bookmark icon on any article to save it here.
                  </p>
                ) : (
                  allArticles
                    .filter((a) => bookmarks.includes(a.id))
                    .map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => selectArticle(art.id)}
                        style={{
                          textAlign: "left",
                          padding: "0.6rem 0.75rem",
                          borderRadius: "8px",
                          border: "1px solid var(--civiq-border)",
                          background: art.id === currentArticle.id ? "var(--civiq-red-soft)" : "var(--civiq-offwhite)",
                          cursor: "pointer",
                        }}
                      >
                        <strong style={{ fontSize: "0.84rem", color: "var(--civiq-navy)" }}>{art.number}</strong>
                        <div style={{ fontSize: "0.76rem", color: "var(--civiq-text-muted)" }}>{art.title}</div>
                      </button>
                    ))
                )}
              </div>
            )}
          </aside>

          {/* Main Open-Book Reading Panel */}
          <article className="book-paper">
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem", paddingBottom: "1rem", borderBottom: "1px solid var(--civiq-border)" }}>
              <div>
                <div style={{ fontSize: "0.76rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--civiq-red)" }}>
                  {currentArticle.partLabel} &bull; {currentArticle.partTitle}
                </div>
                <h2 className="civiq-h2" style={{ marginTop: "0.2rem" }}>
                  {currentArticle.number}: {currentArticle.title}
                </h2>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.45rem" }}>
                <span className="civiq-badge civiq-badge-gold" style={{ fontSize: "0.74rem" }}>
                  Page {currentIndex + 1} of {allArticles.length}
                </span>
                <button
                  type="button"
                  aria-label="Decrease font size"
                  className="btn-secondary btn-sm"
                  disabled={fontScale <= 0.85}
                  onClick={() => setFontScale((s) => Math.max(0.85, Number((s - 0.1).toFixed(2))))}
                >
                  A-
                </button>
                <button
                  type="button"
                  aria-label="Increase font size"
                  className="btn-secondary btn-sm"
                  disabled={fontScale >= 1.3}
                  onClick={() => setFontScale((s) => Math.min(1.3, Number((s + 0.1).toFixed(2))))}
                >
                  A+
                </button>
                <button
                  type="button"
                  onClick={() => toggleBookmark(currentArticle.id)}
                  className="btn-secondary btn-sm"
                  style={{
                    borderColor: bookmarks.includes(currentArticle.id) ? "var(--civiq-red)" : "var(--civiq-border)",
                    color: bookmarks.includes(currentArticle.id) ? "var(--civiq-red)" : "var(--civiq-charcoal)",
                  }}
                >
                  <BookmarkIcon size={16} filled={bookmarks.includes(currentArticle.id)} />
                  <span>{bookmarks.includes(currentArticle.id) ? "Bookmarked" : "Bookmark"}</span>
                </button>
              </div>
            </div>

            {/* Warm Paper Ornamental Two-Page Reading Spread */}
            <div
              className="grid-2"
              style={{
                marginTop: "1.4rem",
                gap: "1.35rem",
                padding: "1.25rem",
                borderRadius: "14px",
                background: "var(--civiq-ivory)",
                border: "2px double #DFC186",
              }}
            >
              {/* Left Folio: Original Text */}
              <div
                style={{
                  background: "var(--civiq-white)",
                  border: "1px solid var(--civiq-border)",
                  borderRadius: "10px",
                  padding: "1.35rem",
                }}
              >
                <div style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--civiq-red)", marginBottom: "0.55rem" }}>
                  Original Constitutional Text
                </div>
                <div
                  className="book-original-text"
                  style={{
                    fontSize: `${(1.03 * fontScale).toFixed(2)}rem`,
                    background: "var(--civiq-ivory)",
                  }}
                >
                  {currentArticle.originalText}
                </div>
              </div>

              {/* Right Folio: Citizen Meaning & Key Takeaways */}
              <div
                style={{
                  background: "var(--civiq-white)",
                  border: "1px solid var(--civiq-border)",
                  borderRadius: "10px",
                  padding: "1.35rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "1rem",
                }}
              >
                <div>
                  <div style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "#8A5D0B", marginBottom: "0.55rem" }}>
                    Simplified Citizen Meaning
                  </div>
                  <p style={{ fontSize: `${(0.96 * fontScale).toFixed(2)}rem`, color: "var(--civiq-charcoal)", lineHeight: 1.72 }}>
                    {currentArticle.simplifiedExplanation}
                  </p>
                </div>

                {currentArticle.keyTakeaways?.length > 0 && (
                  <div
                    style={{
                      padding: "0.9rem 1rem",
                      borderRadius: "10px",
                      background: "var(--civiq-gold-soft)",
                      border: "1px solid #ECD39C",
                    }}
                  >
                    <div style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em", color: "#8A5D0B", marginBottom: "0.45rem" }}>
                      Key Constitutional Safeguards
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                      {currentArticle.keyTakeaways.map((kt) => (
                        <span key={kt} className="civiq-badge" style={{ background: "var(--civiq-white)", fontSize: "0.75rem" }}>
                          {kt}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Previous & Next Navigation */}
            <div style={{ marginTop: "1.5rem", paddingTop: "1.15rem", borderTop: "1px solid var(--civiq-border)", display: "flex", justifyContent: "space-between", gap: "1rem" }}>
              <button
                type="button"
                className="btn-secondary btn-sm"
                disabled={currentIndex <= 0}
                onClick={() => currentIndex > 0 && selectArticle(allArticles[currentIndex - 1].id)}
              >
                &larr; Previous Article
              </button>
              <button
                type="button"
                className="btn-primary btn-sm"
                disabled={currentIndex >= allArticles.length - 1}
                onClick={() => currentIndex < allArticles.length - 1 && selectArticle(allArticles[currentIndex + 1].id)}
              >
                <span>Next Article</span>
                <ArrowRightIcon size={14} />
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
