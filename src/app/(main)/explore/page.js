"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  SourceAttribution,
} from "@/components/DataStates";
import { ArrowRightIcon, SearchIcon } from "@/components/Icons";
import { PageHeader, SectionHeading } from "@/components/UI";
import {
  fetchIndicatorCategories,
  fetchIndicators,
  formatIndicatorValue,
} from "@/services/indicatorService";

const CIVIQ_SECTIONS = [
  { href: "/dashboard", title: "India Dashboard", tag: "Core Live", desc: "National verified metrics, trends, and category coverage." },
  { href: "/news", title: "News & Current Affairs", tag: "Core Live", desc: "Verified reporting and contextual explainers." },
  { href: "/economy", title: "Economy & Business", tag: "Domain", desc: "Macroeconomic overview and financial sector links." },
  { href: "/education", title: "Education", tag: "Domain", desc: "National literacy, school, and higher education overview." },
  { href: "/healthcare", title: "Healthcare", tag: "Domain", desc: "Public health and medical infrastructure overview." },
  { href: "/environment", title: "Environment", tag: "Domain", desc: "Forest cover, air quality, and clean energy overview." },
  { href: "/technology", title: "Science & Technology", tag: "Domain", desc: "ISRO missions, digital public infrastructure, and R&D." },
  { href: "/politics", title: "Politics & Governance", tag: "Domain", desc: "Constitutional governance, Parliament, and elections." },
  { href: "/map", title: "India Map", tag: "Geography", desc: "Interactive state and union territory explorer." },
  { href: "/ranking", title: "Rankings", tag: "Comparison", desc: "National and global ranking comparisons." },
  { href: "/knowledge", title: "Knowledge Hub", tag: "Reference", desc: "Constitution, history, and civic institutions." },
  { href: "/sources", title: "Sources & Methodology", tag: "Trust", desc: "Official institutional references and verification rules." },
];

const GEOGRAPHY_OPTIONS = ["ALL", "NATIONAL", "STATE", "UNION_TERRITORY"];
const DATA_TYPE_OPTIONS = ["ALL", "PERCENTAGE", "CURRENCY", "NUMBER", "INDEX", "RATIO", "COUNT"];

export default function ExplorePage() {
  const [categories, setCategories] = useState([]);
  const [indicators, setIndicators] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, totalPages: 0 });

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [geographyLevel, setGeographyLevel] = useState("ALL");
  const [dataType, setDataType] = useState("ALL");
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchIndicatorCategories({ signal: controller.signal })
      .then((res) => {
        setCategories(Array.isArray(res?.categories) ? res.categories : []);
      })
      .catch((err) => {
        if (!controller.signal.aborted && err?.name !== "AbortError" && err?.code !== "ABORTED") {
          setCategories([]);
        }
      });
    return () => controller.abort();
  }, [reloadTick]);

  const loadIndicators = useCallback(
    async (signal) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchIndicators(
          {
            page,
            limit: 12,
            category: selectedCategory,
            geographyLevel,
            dataType,
            search: appliedSearch,
          },
          { signal }
        );
        setIndicators(Array.isArray(res?.indicators) ? res.indicators : []);
        setPagination(res?.pagination || { page, limit: 12, total: 0, totalPages: 0 });
      } catch (err) {
        if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
        setError(err);
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [page, selectedCategory, geographyLevel, dataType, appliedSearch]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadIndicators(controller.signal);
    return () => controller.abort();
  }, [loadIndicators, reloadTick]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(searchInput.trim());
  }

  function handleReset() {
    setSelectedCategory("all");
    setGeographyLevel("ALL");
    setDataType("ALL");
    setSearchInput("");
    setAppliedSearch("");
    setPage(1);
  }

  const hasFilters =
    selectedCategory !== "all" ||
    geographyLevel !== "ALL" ||
    dataType !== "ALL" ||
    Boolean(appliedSearch);

  return (
    <>
      <PageHeader
        kicker="Explore India & Verified Indicators"
        title="Explore Development Indicators"
        description="Search and browse verified national and state indicators across CIVIQ development domains, or navigate across CIVIQ sections."
        badge={
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <span className="civiq-badge civiq-badge-navy">
              {categories.length} Indicator Categor{categories.length === 1 ? "y" : "ies"}
            </span>
            <span className={`civiq-badge ${pagination.total > 0 ? "civiq-badge-green" : "civiq-badge-gold"}`}>
              {pagination.total} Verified Indicator{pagination.total === 1 ? "" : "s"}
            </span>
          </div>
        }
        actions={
          <Link href="/dashboard" className="btn-secondary btn-sm">
            India Dashboard
          </Link>
        }
      />

      <section className="civiq-section-sm">
        <div className="civiq-container" style={{ maxWidth: 1120, display: "flex", flexDirection: "column", gap: "2.25rem" }}>
          {/* Indicator Explorer Filter Card */}
          <div className="civiq-card-cream" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <form
              onSubmit={handleSearchSubmit}
              style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}
            >
              <div style={{ position: "relative", flex: "1 1 260px" }}>
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "0.85rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--civiq-text-muted)",
                    display: "inline-flex",
                  }}
                >
                  <SearchIcon size={16} />
                </span>
                <input
                  type="search"
                  className="civiq-input"
                  aria-label="Search development indicators"
                  placeholder="Search indicators by name, methodology, or domain..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  style={{ paddingLeft: "2.4rem" }}
                />
              </div>

              <select
                aria-label="Filter by geography level"
                className="civiq-input"
                value={geographyLevel}
                onChange={(e) => {
                  setGeographyLevel(e.target.value);
                  setPage(1);
                }}
                style={{ width: "auto", minWidth: 160 }}
              >
                {GEOGRAPHY_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g === "ALL" ? "All Geographies" : g.replace("_", " ")}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by data type"
                className="civiq-input"
                value={dataType}
                onChange={(e) => {
                  setDataType(e.target.value);
                  setPage(1);
                }}
                style={{ width: "auto", minWidth: 150 }}
              >
                {DATA_TYPE_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d === "ALL" ? "All Data Types" : d}
                  </option>
                ))}
              </select>

              <button type="submit" className="btn-primary btn-sm">
                Search
              </button>

              {hasFilters && (
                <button type="button" className="btn-secondary btn-sm" onClick={handleReset}>
                  Reset
                </button>
              )}
            </form>

            {categories.length > 0 && (
              <div className="pill-tabs" role="tablist" aria-label="Indicator categories">
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === "all"}
                  className={`pill-tab ${selectedCategory === "all" ? "pill-tab-active" : ""}`}
                  onClick={() => {
                    setSelectedCategory("all");
                    setPage(1);
                  }}
                >
                  All Domains
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === cat.slug}
                    className={`pill-tab ${selectedCategory === cat.slug ? "pill-tab-active" : ""}`}
                    onClick={() => {
                      setSelectedCategory(cat.slug);
                      setPage(1);
                    }}
                  >
                    {cat.name}
                    {typeof cat.indicatorCount === "number" ? ` (${cat.indicatorCount})` : ""}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Indicator Results */}
          <div>
            <SectionHeading
              kicker="Verified Dataset Index"
              title="Development Indicators"
              description="Click any verified indicator to inspect historical national observations, state comparisons, methodology, and source records."
            />

            {loading ? (
              <LoadingState
                title="Loading development indicators..."
                message="Querying verified indicators and categories from CIVIQ backend."
              />
            ) : error ? (
              <ErrorState
                title="Unable to load indicators"
                message={error.message}
                details={error.details}
                status={error.status}
                onRetry={() => setReloadTick((t) => t + 1)}
              />
            ) : indicators.length === 0 ? (
              <EmptyState
                title={hasFilters ? "No indicators match these filters" : "No verified indicators published yet"}
                message={
                  hasFilters
                    ? "Try clearing your search keyword or switching to another indicator domain."
                    : "Verified indicator records will appear in this explorer once verified in the CIVIQ backend."
                }
                onAction={hasFilters ? handleReset : undefined}
                actionLabel={hasFilters ? "Reset Filters" : undefined}
              />
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div className="grid-3">
                  {indicators.map((ind) => (
                    <article
                      key={ind._id || ind.slug}
                      className="civiq-card civiq-card-hover"
                      style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.9rem" }}
                    >
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: "0.45rem", flexWrap: "wrap", marginBottom: "0.6rem" }}>
                          {ind.category?.name && (
                            <span className="civiq-badge civiq-badge-muted" style={{ fontSize: "0.72rem" }}>
                              {ind.category.name}
                            </span>
                          )}
                          <span className="civiq-badge civiq-badge-navy" style={{ fontSize: "0.72rem" }}>
                            {ind.geographyLevel || "NATIONAL"}
                          </span>
                        </div>

                        <h3 className="civiq-h3" style={{ fontSize: "1.08rem", marginBottom: "0.45rem" }}>
                          <Link href={`/indicators/${ind.slug}`} style={{ color: "var(--civiq-navy)" }}>
                            {ind.name}
                          </Link>
                        </h3>

                        <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--civiq-red)", marginBottom: "0.3rem" }}>
                          {formatIndicatorValue(ind.value, ind.unit)}
                        </div>

                        <p style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)", marginBottom: "0.55rem" }}>
                          Period: {ind.periodLabel || ind.reportingYear || "Unavailable"} • Type: {ind.dataType}
                        </p>

                        {(ind.shortDescription || ind.description) && (
                          <p style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)", lineHeight: 1.5 }}>
                            {ind.shortDescription || ind.description}
                          </p>
                        )}
                      </div>

                      <div style={{ borderTop: "1px solid #F1ECE4", paddingTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                        <SourceAttribution
                          sourceName={ind.sourceName || ind.sourceOrganization}
                          sourceUrl={ind.sourceUrl}
                          verificationStatus={ind.verificationStatus}
                          verifiedAt={ind.verifiedAt}
                        />
                        <Link
                          href={`/indicators/${ind.slug}`}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.35rem",
                            fontSize: "0.85rem",
                            fontWeight: 700,
                            color: "var(--civiq-red)",
                          }}
                        >
                          <span>Explore Indicator Details</span>
                          <ArrowRightIcon size={14} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>

                {pagination.totalPages > 1 && (
                  <div
                    className="civiq-card-cream"
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "1rem 1.25rem",
                    }}
                  >
                    <div style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>
                      Page {pagination.page} of {pagination.totalPages} ({pagination.total} indicators)
                    </div>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button
                        type="button"
                        className="btn-secondary btn-sm"
                        disabled={pagination.page <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        className="btn-secondary btn-sm"
                        disabled={pagination.page >= pagination.totalPages}
                        onClick={() => setPage((p) => p + 1)}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Domain Category Overview Grid (from backend categories) */}
          {categories.length > 0 && (
            <div>
              <SectionHeading
                kicker="Backend Taxonomy"
                title="National Indicator Categories"
                description="Browse indicators grouped by official development category."
              />
              <div className="grid-3">
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.slug);
                      setPage(1);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="civiq-card civiq-card-hover"
                    style={{
                      textAlign: "left",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "0.65rem",
                    }}
                  >
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
                        <strong style={{ fontSize: "1rem", color: "var(--civiq-navy)" }}>{cat.name}</strong>
                        <span className="civiq-badge civiq-badge-muted" style={{ fontSize: "0.72rem" }}>
                          {cat.indicatorCount || 0} verified
                        </span>
                      </div>
                      {cat.description && (
                        <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", lineHeight: 1.5 }}>
                          {cat.description}
                        </p>
                      )}
                    </div>
                    <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-red)" }}>
                      Filter by {cat.name} &rarr;
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Platform Sections Directory */}
          <div>
            <SectionHeading
              kicker="Platform Navigation"
              title="Explore CIVIQ Modules"
              description="Navigate across core live modules and upcoming domain portals."
            />
            <div className="grid-3">
              {CIVIQ_SECTIONS.map((portal) => (
                <Link
                  key={portal.href}
                  href={portal.href}
                  className="civiq-card civiq-card-hover"
                  style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.85rem" }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.55rem" }}>
                      <h3 className="civiq-h3" style={{ fontSize: "1.08rem" }}>
                        {portal.title}
                      </h3>
                      <span
                        className={`civiq-badge ${portal.tag === "Core Live" ? "civiq-badge-green" : "civiq-badge-muted"}`}
                        style={{ fontSize: "0.7rem" }}
                      >
                        {portal.tag}
                      </span>
                    </div>
                    <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>
                      {portal.desc}
                    </p>
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.84rem", fontWeight: 700, color: "var(--civiq-red)" }}>
                    <span>Open {portal.title}</span>
                    <ArrowRightIcon size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
