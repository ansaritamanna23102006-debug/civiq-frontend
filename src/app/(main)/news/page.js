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
import { formatCivicDate } from "@/services/indicatorService";
import { fetchNewsCategories, fetchNewsList } from "@/services/newsService";

const REGIONS = ["All", "India", "International", "State", "Local"];

export default function NewsPage() {
  const [categories, setCategories] = useState([]);
  const [articles, setArticles] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 9, total: 0, totalPages: 0 });

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchNewsCategories({ signal: controller.signal })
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

  const loadArticles = useCallback(
    async (signal) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchNewsList(
          {
            page,
            limit: 9,
            category: selectedCategory,
            region: selectedRegion,
            featured: featuredOnly,
            search: appliedSearch,
          },
          { signal }
        );
        setArticles(Array.isArray(res?.articles) ? res.articles : []);
        setPagination(res?.pagination || { page, limit: 9, total: 0, totalPages: 0 });
      } catch (err) {
        if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
        setError(err);
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [page, selectedCategory, selectedRegion, featuredOnly, appliedSearch]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadArticles(controller.signal);
    return () => controller.abort();
  }, [loadArticles, reloadTick]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(searchInput.trim());
  }

  function handleResetFilters() {
    setSelectedCategory("all");
    setSelectedRegion("All");
    setFeaturedOnly(false);
    setSearchInput("");
    setAppliedSearch("");
    setPage(1);
  }

  const hasActiveFilters =
    selectedCategory !== "all" || selectedRegion !== "All" || featuredOnly || Boolean(appliedSearch);

  return (
    <>
      <PageHeader
        kicker="Public Affairs & Verified Reporting"
        title="News & Current Affairs"
        description="Explore source-attributed articles across national policy, economy, science, healthcare, education, and governance."
        badge={
          <span className="civiq-badge civiq-badge-navy">
            {pagination.total} Published Article{pagination.total === 1 ? "" : "s"}
          </span>
        }
        actions={
          <Link href="/dashboard" className="btn-secondary btn-sm">
            India Dashboard
          </Link>
        }
      />

      <section className="civiq-section-sm">
        <div className="civiq-container" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {/* Search & Filter Controls */}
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
                  aria-label="Search news articles"
                  placeholder="Search verified news by keyword, policy, or topic..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  style={{ paddingLeft: "2.4rem" }}
                />
              </div>

              <select
                aria-label="Filter by region"
                className="civiq-input"
                value={selectedRegion}
                onChange={(e) => {
                  setSelectedRegion(e.target.value);
                  setPage(1);
                }}
                style={{ width: "auto", minWidth: 150 }}
              >
                {REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg === "All" ? "All Regions" : reg}
                  </option>
                ))}
              </select>

              <label
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  fontSize: "0.86rem",
                  fontWeight: 600,
                  color: "var(--civiq-navy)",
                  cursor: "pointer",
                  padding: "0.45rem 0.65rem",
                  background: "var(--civiq-white)",
                  borderRadius: "8px",
                  border: "1px solid var(--civiq-border)",
                }}
              >
                <input
                  type="checkbox"
                  checked={featuredOnly}
                  onChange={(e) => {
                    setFeaturedOnly(e.target.checked);
                    setPage(1);
                  }}
                />
                <span>Featured only</span>
              </label>

              <button type="submit" className="btn-primary btn-sm">
                Search
              </button>

              {hasActiveFilters && (
                <button type="button" className="btn-secondary btn-sm" onClick={handleResetFilters}>
                  Reset
                </button>
              )}
            </form>

            {categories.length > 0 && (
              <div className="pill-tabs" role="tablist" aria-label="News categories">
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
                  All Categories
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
                    {typeof cat.articleCount === "number" ? ` (${cat.articleCount})` : ""}
                  </button>
                ))}
              </div>
            )}
          </div>

          <SectionHeading
            kicker="Editorial Feed"
            title={appliedSearch ? `Search results for "${appliedSearch}"` : "Published Articles"}
            description="Every article shows its publication category, source attribution, and verification badge."
          />

          {loading ? (
            <LoadingState
              title="Loading news articles..."
              message="Fetching published and verified current affairs reports."
            />
          ) : error ? (
            <ErrorState
              title="Unable to load news feed"
              message={error.message}
              details={error.details}
              status={error.status}
              onRetry={() => setReloadTick((t) => t + 1)}
            />
          ) : articles.length === 0 ? (
            <EmptyState
              title={hasActiveFilters ? "No matching news articles found" : "No published news articles yet"}
              message={
                hasActiveFilters
                  ? "No published articles match your current search or filter criteria."
                  : "Published current affairs briefings will appear here once articles are published in the CIVIQ backend."
              }
              onAction={hasActiveFilters ? handleResetFilters : undefined}
              actionLabel={hasActiveFilters ? "Clear Filters" : undefined}
            />
          ) : (
            <>
              <div className="grid-3">
                {articles.map((article) => {
                  const publishedLabel = formatCivicDate(article.publishedAt || article.createdAt);
                  return (
                    <article
                      key={article._id || article.slug}
                      className="civiq-card civiq-card-hover"
                      style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}
                    >
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.45rem", flexWrap: "wrap", marginBottom: "0.7rem" }}>
                          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                            {article.category?.name && (
                              <span className="civiq-badge civiq-badge-muted" style={{ fontSize: "0.72rem" }}>
                                {article.category.name}
                              </span>
                            )}
                            {article.isFeatured && (
                              <span className="civiq-badge civiq-badge-gold" style={{ fontSize: "0.72rem" }}>
                                Featured
                              </span>
                            )}
                          </div>
                          {publishedLabel && (
                            <span style={{ fontSize: "0.74rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>
                              {publishedLabel}
                            </span>
                          )}
                        </div>

                        <h3 className="civiq-h3" style={{ marginBottom: "0.55rem", fontSize: "1.12rem" }}>
                          <Link href={`/news/${article.slug}`} style={{ color: "var(--civiq-navy)" }}>
                            {article.title}
                          </Link>
                        </h3>

                        <p style={{ fontSize: "0.9rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>
                          {article.summary}
                        </p>
                      </div>

                      <div style={{ borderTop: "1px solid #F1ECE4", paddingTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                        <SourceAttribution
                          sourceName={article.sourceName}
                          sourceUrl={article.sourceUrl}
                          verificationStatus={article.verificationStatus}
                          verifiedAt={article.verifiedAt}
                          note={article.region ? `Region: ${article.region}${article.state ? ` (${article.state})` : ""}` : undefined}
                        />
                        <Link
                          href={`/news/${article.slug}`}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.35rem",
                            fontSize: "0.86rem",
                            fontWeight: 700,
                            color: "var(--civiq-red)",
                          }}
                        >
                          <span>Read Full Article</span>
                          <ArrowRightIcon size={14} />
                        </Link>
                      </div>
                    </article>
                  );
                })}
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
                    Page {pagination.page} of {pagination.totalPages} ({pagination.total} articles)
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
            </>
          )}
        </div>
      </section>
    </>
  );
}
