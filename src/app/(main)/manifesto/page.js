"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { EmptyState, ErrorState, LoadingState } from "@/components/DataStates";
import { ArrowRightIcon, BookOpenIcon, CloseIcon, FileTextIcon, SearchIcon } from "@/components/Icons";
import { PageHeader, SectionHeading } from "@/components/UI";
import { fetchManifestoLibrary, fetchManifestoLibraryDetail } from "@/services/manifestoService";

export default function ManifestoPage() {
  const [partyFilter, setPartyFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [facets, setFacets] = useState({ parties: [], years: [], electionTypes: [] });
  const [totalCount, setTotalCount] = useState(0);

  const [selectedSlug, setSelectedSlug] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailDoc, setDetailDoc] = useState(null);

<<<<<<< Updated upstream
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
=======
  const loadLibrary = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchManifestoLibrary(
        {
          party: partyFilter,
          year: yearFilter,
          electionType: typeFilter,
          search,
          limit: 50,
        },
        { signal }
      );
      if (signal?.aborted) return;
      setDocuments(Array.isArray(res?.documents) ? res.documents : []);
      setTotalCount(res?.pagination?.total || 0);
      if (res?.filters) {
        setFacets({
          parties: res.filters.parties || [],
          years: res.filters.years || [],
          electionTypes: res.filters.electionTypes || [],
        });
>>>>>>> Stashed changes
      }
    } catch (err) {
      if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
      setError(err);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [partyFilter, yearFilter, typeFilter, search]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => loadLibrary(controller.signal), search ? 240 : 0);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [loadLibrary, search]);

  const openDocumentModal = async (doc) => {
    setSelectedSlug(doc.slug);
    setDetailDoc(doc);
    setDetailLoading(true);
    try {
      const res = await fetchManifestoLibraryDetail(doc.slug);
      if (res?.document) setDetailDoc(res.document);
    } catch {
      // keep summary card fallback if detail fails
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        kicker="MongoDB Election Manifesto Archive"
        title="Political Manifestos Library"
        description="Structured text, key pledges, and election metadata extracted from 28 Lok Sabha and Vidhan Sabha party manifesto PDFs — indexed directly in MongoDB for fast querying."
        actions={
          <Link href="/promises" className="btn-primary btn-sm">
            <span>Track Promise Delivery</span>
            <ArrowRightIcon size={14} />
          </Link>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
        {/* Filter Bar */}
        <div className="civiq-card" style={{ marginBottom: "1.75rem", padding: "1.25rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "1rem" }}>
            <div>
              <label htmlFor="man-search" style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", display: "block", marginBottom: "0.35rem" }}>
                Search Indexed Manifestos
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
                  placeholder="Party, state, pledge, keyword..."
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
                <option value="All">All Parties</option>
                {facets.parties.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="man-year" style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", display: "block", marginBottom: "0.35rem" }}>
                Election Year
              </label>
              <select id="man-year" className="civiq-select" value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
                <option value="All">All Years</option>
                {facets.years.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="man-type" style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--civiq-text-muted)", display: "block", marginBottom: "0.35rem" }}>
                Election Scope
              </label>
              <select id="man-type" className="civiq-select" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                <option value="All">All Elections</option>
                {facets.electionTypes.map((et) => (
                  <option key={et} value={et}>{et}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <SectionHeading
          kicker="MongoDB Collection: Manifestos"
          title={`Indexed Party Manifestos (${totalCount})`}
          description="Click any manifesto document below to inspect extracted highlights, themes, and page excerpts stored directly in MongoDB."
        />

        {loading ? (
          <LoadingState title="Loading Manifesto Archive from MongoDB..." message="Fetching indexed party manifestos and extracted sections." />
        ) : error ? (
          <ErrorState title="Could not load manifesto library" message={error.message} onRetry={() => loadLibrary()} />
        ) : documents.length === 0 ? (
          <EmptyState title="No manifestos match this filter" message="Try clearing the search query or selecting All Parties." />
        ) : (
          <div className="grid-3">
            {documents.map((doc) => (
              <article
                key={doc.slug}
                className="civiq-card civiq-card-hover"
                style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.9rem" }}
              >
                <div>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.45rem", marginBottom: "0.65rem" }}>
                    <span className="civiq-badge civiq-badge-red">{doc.partyAbbreviation}</span>
                    <span className="civiq-badge civiq-badge-gold">
                      {doc.electionYear} &bull; {doc.electionType}
                    </span>
                  </div>

                  <h3 className="civiq-h3" style={{ marginBottom: "0.4rem", fontSize: "1.02rem" }}>{doc.title}</h3>
                  <div style={{ fontSize: "0.76rem", fontWeight: 600, color: "var(--civiq-text-muted)", marginBottom: "0.55rem" }}>
                    {doc.state} &bull; {doc.pageCount} pages &bull; {doc.language}
                  </div>
                  <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", lineHeight: 1.5 }}>
                    {doc.summary}
                  </p>

                  {Array.isArray(doc.keyThemes) && doc.keyThemes.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.7rem" }}>
                      {doc.keyThemes.slice(0, 3).map((th) => (
                        <span key={th} className="civiq-badge civiq-badge-muted" style={{ fontSize: "0.7rem" }}>
                          {th}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ paddingTop: "0.7rem", borderTop: "1px solid #F1ECE4", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--civiq-text-muted)" }}>
                    {doc.extractionType === "FULL_TEXT_EXTRACTED"
                      ? `${doc.highlights?.length || 0} key pledges extracted`
                      : "Scanned archive indexed"}
                  </span>
                  <button type="button" className="btn-secondary btn-sm" onClick={() => openDocumentModal(doc)}>
                    <BookOpenIcon size={14} />
                    <span>Read Data</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Modal inspecting full extracted MongoDB record */}
      {selectedSlug && detailDoc && (
        <div
          className="civiq-modal-backdrop"
          onClick={() => {
            setSelectedSlug(null);
            setDetailDoc(null);
          }}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="civiq-modal-box"
            onClick={(e) => e.stopPropagation()}
            style={{ padding: "1.6rem", maxWidth: 760, maxHeight: "88vh", overflowY: "auto" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginBottom: "0.85rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                <span className="civiq-badge civiq-badge-red">{detailDoc.party}</span>
                <span className="civiq-badge civiq-badge-gold">{detailDoc.electionYear} &bull; {detailDoc.electionType}</span>
              </div>
              <button
                type="button"
                aria-label="Close manifesto details"
                onClick={() => {
                  setSelectedSlug(null);
                  setDetailDoc(null);
                }}
                style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid var(--civiq-border)", background: "var(--civiq-cream)", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
              >
                <CloseIcon size={15} />
              </button>
            </div>

            <h3 className="civiq-h3" style={{ fontSize: "1.28rem", marginBottom: "0.35rem" }}>{detailDoc.title}</h3>
            <div style={{ fontSize: "0.8rem", color: "var(--civiq-text-muted)", marginBottom: "1rem" }}>
              Scope: {detailDoc.state} &bull; Pages: {detailDoc.pageCount} &bull; Language: {detailDoc.language} &bull; Indexed in MongoDB
            </div>

            {detailLoading ? (
              <LoadingState title="Loading extracted manifesto content..." />
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
                {Array.isArray(detailDoc.highlights) && detailDoc.highlights.length > 0 && (
                  <div className="civiq-card-cream" style={{ padding: "1rem" }}>
                    <h4 style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--civiq-red)", marginBottom: "0.55rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                      <FileTextIcon size={15} />
                      <span>Extracted Key Pledges &amp; Commitments</span>
                    </h4>
                    <ul style={{ paddingLeft: "1.2rem", display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.85rem", lineHeight: 1.5 }}>
                      {detailDoc.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {Array.isArray(detailDoc.sections) && detailDoc.sections.length > 0 && (
                  <div>
                    <h4 style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--civiq-charcoal)", marginBottom: "0.55rem" }}>
                      Extracted Page Excerpts (from MongoDB)
                    </h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                      {detailDoc.sections.map((sec, idx) => (
                        <div key={idx} style={{ padding: "0.75rem", borderRadius: 10, border: "1px solid var(--civiq-border)", background: "#FFFDF9", fontSize: "0.82rem", lineHeight: 1.55 }}>
                          <strong style={{ color: "var(--civiq-red)", display: "block", marginBottom: "0.2rem" }}>
                            Page {sec.page}
                          </strong>
                          <span>{sec.excerpt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {(!detailDoc.highlights?.length && !detailDoc.sections?.length) && (
                  <div className="civiq-card-cream" style={{ padding: "1rem", fontSize: "0.86rem", lineHeight: 1.55 }}>
                    {detailDoc.summary}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
