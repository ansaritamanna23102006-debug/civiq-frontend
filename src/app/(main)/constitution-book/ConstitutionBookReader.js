"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDownIcon, FileTextIcon, SearchIcon } from "@/components/Icons";
import {
  CONSTITUTION_APPENDICES,
  CONSTITUTION_BOOK_PARTS,
  CONSTITUTION_SCHEDULES_GUIDE,
} from "@/data/constitutionGuideData";
import { LeftFolioContent, RightFolioContent, SpeakerIcon } from "./BookFolio";
import "./constitution-book.css";

const FLIP_DURATION_MS = 640;

/** Renders a supple 3-segment hinged paper sheet so turning bends smoothly around the spine */
function TurningPaperLeaf({ direction, outEntry, inEntry, isMobile }) {
  const isNext = direction === "next";

  // Mobile single-page turns keep the existing nimble sheet turn
  if (isMobile) {
    return (
      <div
        key={`m-${outEntry.id}-${inEntry.id}`}
        className={`cbook-leaf ${isNext ? "cbook-leaf-next-mobile" : "cbook-leaf-prev-mobile"}`}
        aria-hidden="true"
      >
        <div className="cbook-seg-face">
          <RightFolioContent entry={isNext ? outEntry : inEntry} showMobilePart />
        </div>
      </div>
    );
  }

  const frontFolio = isNext ? <RightFolioContent entry={outEntry} /> : <LeftFolioContent entry={outEntry} />;
  const backFolio = isNext ? <LeftFolioContent entry={inEntry} /> : <RightFolioContent entry={inEntry} />;

  // Next slices progress spine->outer (0,1,2) on front and settle outer<-spine (2,1,0) on back; Prev reverses both
  const frontSlices = isNext ? ["slice-0", "slice-1", "slice-2"] : ["slice-2", "slice-1", "slice-0"];
  const backSlices = isNext ? ["slice-2", "slice-1", "slice-0"] : ["slice-0", "slice-1", "slice-2"];
  const dirKey = isNext ? "next" : "prev";

  const renderSegment = (idx) => (
    <div className={`cbook-seg cbook-seg-${dirKey}-${idx + 1}`}>
      <div className="cbook-seg-face is-front">
        <div className="cbook-seg-clip">
          <div className={`cbook-seg-sheet ${frontSlices[idx]}`}>{frontFolio}</div>
        </div>
      </div>
      <div className={`cbook-seg-face is-back-${dirKey}`}>
        <div className="cbook-seg-clip">
          <div className={`cbook-seg-sheet ${backSlices[idx]}`}>{backFolio}</div>
        </div>
      </div>
      {idx < 2 ? renderSegment(idx + 1) : null}
    </div>
  );

  return (
    <div
      key={`d-${outEntry.id}-${inEntry.id}`}
      className={`cbook-leaf cbook-leaf-${dirKey}`}
      aria-hidden="true"
    >
      {renderSegment(0)}
    </div>
  );
}

export default function ConstitutionBookReader({ embedded = false }) {
  const allEntries = useMemo(() => {
    const partEntries = CONSTITUTION_BOOK_PARTS.flatMap((part) =>
      part.articles.map((art) => ({
        ...art,
        group: "parts",
        partId: part.partId,
        partLabel: part.partLabel,
        partTitle: part.partTitle,
      }))
    );
    const scheduleEntries = CONSTITUTION_SCHEDULES_GUIDE.map((sch) => ({
      ...sch,
      group: "schedules",
      partId: "schedules",
      partLabel: "Schedules",
      partTitle: "Schedules of the Constitution",
      status: "active",
    }));
    const appendixEntries = CONSTITUTION_APPENDICES.map((app) => ({
      ...app,
      group: "appendices",
      partId: "appendices",
      partLabel: "Appendices",
      partTitle: "Appendices in the Source Edition",
      status: "active",
    }));
    return [...partEntries, ...scheduleEntries, ...appendixEntries];
  }, []);

  const defaultEntry = allEntries[0];
  const [selectedId, setSelectedId] = useState(defaultEntry.id);
  const [renderedId, setRenderedId] = useState(defaultEntry.id);
  const [flipState, setFlipState] = useState(null);
  const flipTimerRef = useRef(null);

  const [sidebarMode, setSidebarMode] = useState("parts");
  const [openParts, setOpenParts] = useState({ preamble: true, "part-i": true });
  const [searchTerm, setSearchTerm] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);

  const currentIndex = allEntries.findIndex((a) => a.id === selectedId);
  const currentEntry = allEntries[currentIndex] || allEntries[0];
  const renderedEntry = allEntries.find((a) => a.id === renderedId) || currentEntry;

  useEffect(() => {
    const syncViewport = () => setIsMobileView(window.innerWidth <= 768);
    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => {
      window.removeEventListener("resize", syncViewport);
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const navigateToEntry = useCallback(
    (targetId) => {
      const targetIndex = allEntries.findIndex((a) => a.id === targetId);
      if (targetIndex < 0 || targetId === selectedId) return;

      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        setSpeaking(false);
      }
      if (flipTimerRef.current) {
        clearTimeout(flipTimerRef.current);
        flipTimerRef.current = null;
      }

      // If user turns again mid-flip, commit the in-flight page immediately so turns never feel sticky
      const prevRendered = flipState?.inEntry || allEntries.find((a) => a.id === selectedId) || renderedEntry;
      const nextEnt = allEntries[targetIndex];
      const prevIdx = allEntries.findIndex((a) => a.id === prevRendered.id);
      const direction = targetIndex > prevIdx ? "next" : "prev";

      setSelectedId(targetId);
      if (nextEnt.group === "parts") {
        setSidebarMode("parts");
        setOpenParts((prev) => ({ ...prev, [nextEnt.partId]: true }));
      } else {
        setSidebarMode(nextEnt.group);
      }

      setRenderedId(prevRendered.id);
      setFlipState({ direction, outEntry: prevRendered, inEntry: nextEnt });

      flipTimerRef.current = setTimeout(() => {
        setRenderedId(targetId);
        setFlipState(null);
        flipTimerRef.current = null;
      }, FLIP_DURATION_MS);
    },
    [allEntries, flipState, renderedEntry, selectedId]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      if (e.key === "ArrowRight" && currentIndex < allEntries.length - 1) {
        navigateToEntry(allEntries[currentIndex + 1].id);
      } else if (e.key === "ArrowLeft" && currentIndex > 0) {
        navigateToEntry(allEntries[currentIndex - 1].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [allEntries, currentIndex, navigateToEntry]);

  const toggleReadAloud = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utter = new SpeechSynthesisUtterance(
      `${currentEntry.number}. ${currentEntry.title}. ${currentEntry.point1} ${currentEntry.point2}`
    );
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const filteredParts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return CONSTITUTION_BOOK_PARTS;
    return CONSTITUTION_BOOK_PARTS.map((part) => ({
      ...part,
      articles: part.articles.filter(
        (a) =>
          a.number.toLowerCase().includes(q) ||
          a.articleNumber.toLowerCase().includes(q) ||
          a.title.toLowerCase().includes(q) ||
          a.point1.toLowerCase().includes(q) ||
          a.point2.toLowerCase().includes(q)
      ),
    })).filter((p) => p.articles.length > 0);
  }, [searchTerm]);

  const filteredSchedules = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return CONSTITUTION_SCHEDULES_GUIDE;
    return CONSTITUTION_SCHEDULES_GUIDE.filter(
      (s) => s.number.toLowerCase().includes(q) || s.title.toLowerCase().includes(q) || s.point1.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const filteredAppendices = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return CONSTITUTION_APPENDICES;
    return CONSTITUTION_APPENDICES.filter(
      (a) => a.number.toLowerCase().includes(q) || a.title.toLowerCase().includes(q) || a.point1.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const leftBaseEntry = flipState?.direction === "prev" ? flipState.inEntry : renderedEntry;
  const rightBaseEntry = flipState?.direction === "next" ? flipState.inEntry : renderedEntry;

  const isFirst = currentIndex <= 0;
  const isLast = currentIndex >= allEntries.length - 1;
  const isFlipping = Boolean(flipState);

  return (
    <div className={`cbook-page-wrap ${embedded ? "is-embedded" : ""}`}>
      <div className="cbook-header-bar">
        <div>
          <h1 className="cbook-page-title">
            {embedded ? "The Constitution of India — Interactive Book" : "Constitution of India — Interactive Book"}
          </h1>
          <span className="cbook-page-subtitle">
            {embedded
              ? "Adopted 26 Nov 1949 • Enforced 26 Jan 1950 • 504 Articles • Preamble • 12 Schedules • 3 Appendices"
              : "504 Articles • Preamble • 12 Schedules • 3 Appendices (from uploaded Constitution PDF)"}
          </span>
        </div>

        {embedded ? (
          <a href="#pillars-and-provisions" className="cbook-back-btn">
            <span>Pillars &amp; Provisions</span>
            <span>&rsaquo;</span>
          </a>
        ) : (
          <Link href="/constitution" className="cbook-back-btn">
            <span>&lsaquo;</span>
            <span>Back to Overview</span>
          </Link>
        )}
      </div>

      {/* Centered Physical Hardcover Constitution Volume */}
      <div className="cbook-stage">
        <div className="cbook-cover">
          <span className="cbook-brass-corner cbook-brass-tl" aria-hidden="true" />
          <span className="cbook-brass-corner cbook-brass-tr" aria-hidden="true" />
          <span className="cbook-brass-corner cbook-brass-bl" aria-hidden="true" />
          <span className="cbook-brass-corner cbook-brass-br" aria-hidden="true" />

          <div className="cbook-pages-stack">
            <div className="cbook-spread" data-flipping={isFlipping}>
              <LeftFolioContent entry={leftBaseEntry} />
              <RightFolioContent entry={rightBaseEntry} showMobilePart={isMobileView} />

              <button
                type="button"
                className="cbook-corner-turn-btn cbook-corner-turn-prev"
                aria-label="Turn previous page from left corner"
                title="Previous page"
                disabled={isFirst}
                onClick={() => !isFirst && navigateToEntry(allEntries[currentIndex - 1].id)}
              />
              <button
                type="button"
                className="cbook-corner-turn-btn cbook-corner-turn-next"
                aria-label="Turn next page from right corner"
                title="Next page"
                disabled={isLast}
                onClick={() => !isLast && navigateToEntry(allEntries[currentIndex + 1].id)}
              />

              {flipState && (
                <div
                  key={`shadow-${flipState.outEntry.id}-${flipState.inEntry.id}`}
                  className={`cbook-cast-shadow ${
                    flipState.direction === "next" ? "cbook-cast-shadow-next" : "cbook-cast-shadow-prev"
                  }`}
                  aria-hidden="true"
                />
              )}

              {flipState && (
                <TurningPaperLeaf
                  direction={flipState.direction}
                  outEntry={flipState.outEntry}
                  inEntry={flipState.inEntry}
                  isMobile={isMobileView}
                />
              )}
            </div>

            <div className="cbook-ribbon-bookmark" aria-hidden="true" />
          </div>
        </div>

        <div className="cbook-controls-bar">
          <div className="cbook-page-indicator">
            Page {currentIndex + 1} of {allEntries.length} &bull; {currentEntry.number}
          </div>

          <div className="cbook-nav-group">
            <button
              type="button"
              className="cbook-btn-cream"
              aria-label="Previous Article"
              title="Previous page (Left Arrow)"
              disabled={isFirst}
              onClick={() => !isFirst && navigateToEntry(allEntries[currentIndex - 1].id)}
            >
              &lsaquo; Previous
            </button>
            <button
              type="button"
              className="cbook-btn-red"
              aria-label="Next Article"
              title="Next page (Right Arrow)"
              disabled={isLast}
              onClick={() => !isLast && navigateToEntry(allEntries[currentIndex + 1].id)}
            >
              Next &rsaquo;
            </button>
          </div>

          <div className="cbook-action-group">
            <button
              type="button"
              aria-label={speaking ? "Stop reading aloud" : "Read article aloud"}
              className={`cbook-btn-cream ${speaking ? "is-active" : ""}`}
              onClick={toggleReadAloud}
            >
              <SpeakerIcon size={15} />
              <span>{speaking ? "Stop" : "Listen"}</span>
            </button>
            <a
              href="/constitution_article_by_article_website_guide.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cbook-btn-red"
            >
              <FileTextIcon size={15} />
              <span>Open PDF Guide</span>
            </a>
          </div>
        </div>
      </div>

      {/* Table of Contents Below the Centered Volume */}
      <aside className="cbook-toc" aria-label="Table of Contents">
        <div className="cbook-toc-top">
          <h2 className="cbook-toc-header">Table of Contents</h2>

          <div className="cbook-toc-controls">
            <div style={{ position: "relative", minWidth: "240px" }}>
              <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
                <SearchIcon size={14} />
              </span>
              <input
                type="search"
                aria-label="Search within book"
                className="civiq-input"
                style={{ paddingLeft: "2rem", paddingTop: "0.4rem", paddingBottom: "0.4rem", fontSize: "0.82rem" }}
                placeholder="Search Article (e.g. 21A, 368)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="civiq-tabs" style={{ display: "inline-grid", gridTemplateColumns: "repeat(3, auto)" }}>
              {[
                { id: "parts", label: "Articles" },
                { id: "schedules", label: "Schedules" },
                { id: "appendices", label: "Appendix" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`civiq-tab ${sidebarMode === t.id ? "active" : ""}`}
                  style={{ padding: "0.38rem 0.85rem", fontSize: "0.78rem" }}
                  onClick={() => setSidebarMode(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          {sidebarMode === "parts" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              {filteredParts.length === 0 ? (
                <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", padding: "0.35rem" }}>
                  No articles match &ldquo;{searchTerm}&rdquo;.
                </p>
              ) : (
                filteredParts.map((part) => {
                  const isOpen = searchTerm.trim() ? true : Boolean(openParts[part.partId]);
                  return (
                    <div key={part.partId} style={{ borderBottom: "1px solid #F3ECE2", paddingBottom: "0.35rem" }}>
                      <button
                        type="button"
                        className="cbook-part-btn"
                        aria-expanded={isOpen}
                        onClick={() => setOpenParts((prev) => ({ ...prev, [part.partId]: !isOpen }))}
                      >
                        <span>
                          {part.partLabel}: {part.partTitle} ({part.articles.length})
                        </span>
                        <span style={{ transform: isOpen ? "rotate(0deg)" : "rotate(-90deg)", transition: "transform 0.15s ease", display: "inline-flex", flexShrink: 0 }}>
                          <ChevronDownIcon size={14} />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="cbook-toc-grid" style={{ marginTop: "0.35rem" }}>
                          {part.articles.map((art) => {
                            const active = art.id === currentEntry.id;
                            return (
                              <button
                                key={art.id}
                                type="button"
                                onClick={() => {
                                  navigateToEntry(art.id);
                                  if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
                                }}
                                className={`cbook-art-btn ${active ? "active" : ""}`}
                              >
                                <div style={{ fontSize: "0.8rem", fontWeight: active ? 700 : 600, color: active ? "var(--civiq-red-deep)" : "var(--civiq-charcoal)" }}>
                                  {art.number}{art.status === "omitted" ? " (Omitted)" : ""}
                                </div>
                                <div style={{ fontSize: "0.73rem", color: "var(--civiq-text-muted)", lineHeight: 1.3 }}>
                                  {art.title}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {sidebarMode === "schedules" && (
            <div className="cbook-toc-grid">
              {filteredSchedules.map((sch) => {
                const active = sch.id === currentEntry.id;
                return (
                  <button
                    key={sch.id}
                    type="button"
                    onClick={() => {
                      navigateToEntry(sch.id);
                      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`cbook-art-btn ${active ? "active" : ""}`}
                  >
                    <strong style={{ fontSize: "0.8rem", color: "var(--civiq-red)", display: "block" }}>{sch.number}</strong>
                    <span style={{ fontSize: "0.74rem", color: "var(--civiq-charcoal)" }}>{sch.title}</span>
                  </button>
                );
              })}
            </div>
          )}

          {sidebarMode === "appendices" && (
            <div className="cbook-toc-grid">
              {filteredAppendices.map((app) => {
                const active = app.id === currentEntry.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      navigateToEntry(app.id);
                      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`cbook-art-btn ${active ? "active" : ""}`}
                  >
                    <strong style={{ fontSize: "0.8rem", color: "var(--civiq-red)", display: "block" }}>{app.number}</strong>
                    <span style={{ fontSize: "0.74rem", color: "var(--civiq-charcoal)" }}>{app.title}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
