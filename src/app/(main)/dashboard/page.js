"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AreaLineChart, HorizontalProgressList } from "@/components/Charts";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  SourceAttribution,
  VerificationBadge,
} from "@/components/DataStates";
import {
  ArrowRightIcon,
  BookOpenIcon,
  GlobeIcon,
  MapPinIcon,
  ShieldIcon,
  TrendUpIcon,
  UsersIcon,
} from "@/components/Icons";
import { PageHeader, SectionHeading, StatCard } from "@/components/UI";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  fetchDashboardOverview,
  fetchDashboardStates,
  fetchDashboardSummary,
  fetchDashboardTrends,
} from "@/services/dashboardService";
import {
  fetchIndicators,
  formatCivicDate,
  formatIndicatorValue,
} from "@/services/indicatorService";

const TREND_BADGE_MAP = {
  INCREASING: { className: "civiq-badge-green", label: "Increasing" },
  DECREASING: { className: "civiq-badge-red", label: "Decreasing" },
  STABLE: { className: "civiq-badge-navy", label: "Stable" },
  UNKNOWN: { className: "civiq-badge-muted", label: "Baseline" },
};

function formatTrendChange(ind) {
  if (ind?.changePercentage === null || ind?.changePercentage === undefined) {
    return null;
  }
  const num = Number(ind.changePercentage);
  if (Number.isNaN(num)) return null;
  const sign = num > 0 ? "+" : "";
  return `${sign}${num.toFixed(1)}% vs prior period`;
}

function DashboardContent() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [reloadTick, setReloadTick] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [overview, setOverview] = useState(null);
  const [summary, setSummary] = useState(null);
  const [trends, setTrends] = useState([]);
  const [states, setStates] = useState([]);
  const [indicators, setIndicators] = useState([]);

  const loadDashboard = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const [overviewRes, summaryRes, trendsRes, statesRes, indicatorsRes] = await Promise.all([
        fetchDashboardOverview({ signal }),
        fetchDashboardSummary({ signal }),
        fetchDashboardTrends({ signal }),
        fetchDashboardStates({ signal }),
        fetchIndicators({ limit: 50 }, { signal }),
      ]);

      setOverview(overviewRes || {});
      setSummary(summaryRes || {});
      setTrends(Array.isArray(trendsRes?.trends) ? trendsRes.trends : []);
      setStates(Array.isArray(statesRes?.states) ? statesRes.states : []);
      setIndicators(Array.isArray(indicatorsRes?.indicators) ? indicatorsRes.indicators : []);
    } catch (err) {
      if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
      setError(err);
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadDashboard(controller.signal);
    return () => controller.abort();
  }, [loadDashboard, reloadTick]);

  const categories = useMemo(() => {
    if (Array.isArray(overview?.categorySummaries) && overview.categorySummaries.length > 0) {
      return overview.categorySummaries;
    }
    return Array.isArray(summary?.categories) ? summary.categories : [];
  }, [overview, summary]);

  const filteredIndicators = useMemo(() => {
    const pool =
      indicators.length > 0
        ? indicators
        : Array.isArray(overview?.featuredIndicators)
          ? overview.featuredIndicators
          : [];

    if (selectedCategory === "all") return pool;
    return pool.filter((item) => item?.category?.slug === selectedCategory);
  }, [indicators, overview, selectedCategory]);

  const filteredTrends = useMemo(() => {
    if (selectedCategory === "all") return trends;
    return trends.filter((item) => item?.indicator?.category?.slug === selectedCategory);
  }, [trends, selectedCategory]);

  const featuredIndicators = useMemo(() => {
    const featured = filteredIndicators.filter((item) => item.isFeatured);
    return featured.length > 0 ? featured : filteredIndicators;
  }, [filteredIndicators]);

  const latestObservations = useMemo(() => {
    const obs = Array.isArray(overview?.latestObservations) ? overview.latestObservations : [];
    if (selectedCategory === "all") return obs;
    const catObj = categories.find((c) => c.slug === selectedCategory);
    if (!catObj) return obs;
    return obs.filter((o) => String(o?.indicator?.category || "") === String(catObj._id || catObj.id || ""));
  }, [overview, selectedCategory, categories]);

  const totalVerifiedIndicators = summary?.totalVerifiedIndicators ?? indicators.length ?? 0;
  const totalCategories = summary?.totalCategories ?? categories.length ?? 0;
  const lastUpdatedLabel = formatCivicDate(overview?.lastUpdatedAt);

  const progressItems = useMemo(() => {
    return categories
      .filter((c) => (c.indicatorCount || 0) > 0)
      .slice(0, 8)
      .map((c) => ({
        label: c.name,
        value: c.indicatorCount,
        display: `${c.indicatorCount} verified${c.latestReportingYear ? ` • ${c.latestReportingYear}` : ""}`,
        color: "var(--civiq-red)",
      }));
  }, [categories]);

  return (
    <>
      <PageHeader
        kicker="National Civic Intelligence & Live Indicators"
        title={
          <>
            National Civic Intelligence{" "}
            <span style={{ color: "var(--civiq-red)" }}>Dashboard</span>
          </>
        }
        description="Explore verified national development statistics, domain coverage, historical observation trends, and state-level data availability backed by transparent primary sources."
        badge={
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <span className={`civiq-badge ${totalVerifiedIndicators > 0 ? "civiq-badge-green" : "civiq-badge-gold"}`}>
              {totalVerifiedIndicators > 0
                ? `${totalVerifiedIndicators} Verified National Indicator${totalVerifiedIndicators === 1 ? "" : "s"}`
                : "Awaiting Verified Observations"}
            </span>
            {lastUpdatedLabel && (
              <span className="civiq-badge civiq-badge-navy">Last Verified: {lastUpdatedLabel}</span>
            )}
          </div>
        }
        actions={
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <Link href="/explore" className="btn-primary btn-sm">
              Explore All Indicators
            </Link>
            <Link href="/news" className="btn-secondary btn-sm">
              Latest Verified News
            </Link>
          </div>
        }
      />

      <section className="civiq-section-sm">
        <div className="civiq-container">
          {loading ? (
            <LoadingState
              title="Loading India National Dashboard..."
              message="Retrieving verified indicator snapshots, historical trends, and category summaries."
            />
          ) : error ? (
            <ErrorState
              title="Could not load dashboard metrics"
              message={error.message}
              details={error.details}
              status={error.status}
              onRetry={() => setReloadTick((t) => t + 1)}
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
              {/* Core Dashboard Summary KPIs */}
              <div className="stat-grid">
                <StatCard
                  icon={<ShieldIcon size={21} />}
                  value={totalVerifiedIndicators}
                  label="Verified Indicators Published"
                  meta="Live DB"
                  tone="green"
                />
                <StatCard
                  icon={<GlobeIcon size={21} />}
                  value={totalCategories}
                  label="National Development Domains"
                  meta="Categories"
                  tone="navy"
                />
                <StatCard
                  icon={<TrendUpIcon size={21} />}
                  value={trends.length}
                  label="Tracked National Trend Series"
                  meta="Time Series"
                  tone="red"
                />
                <StatCard
                  icon={<MapPinIcon size={21} />}
                  value={states.length}
                  label="States & UTs with Verified Data"
                  meta="Regional"
                  tone="gold"
                />
              </div>

              {/* Domain Filter Bar */}
              {categories.length > 0 && (
                <div className="civiq-card-cream" style={{ padding: "1.25rem 1.35rem" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", marginBottom: "0.85rem" }}>
                    <div>
                      <strong style={{ fontSize: "0.95rem", color: "var(--civiq-navy)" }}>
                        Filter by Development Domain
                      </strong>
                      <p style={{ fontSize: "0.82rem", color: "var(--civiq-text-muted)" }}>
                        Population, economy, education, healthcare, environment, and governance categories from CIVIQ backend.
                      </p>
                    </div>
                    {selectedCategory !== "all" && (
                      <button
                        type="button"
                        className="btn-secondary btn-sm"
                        onClick={() => setSelectedCategory("all")}
                      >
                        Reset Filter
                      </button>
                    )}
                  </div>

                  <div className="pill-tabs" role="tablist" aria-label="Indicator domains">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedCategory === "all"}
                      className={`pill-tab ${selectedCategory === "all" ? "pill-tab-active" : ""}`}
                      onClick={() => setSelectedCategory("all")}
                    >
                      All Domains ({totalVerifiedIndicators})
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        role="tab"
                        aria-selected={selectedCategory === cat.slug}
                        className={`pill-tab ${selectedCategory === cat.slug ? "pill-tab-active" : ""}`}
                        onClick={() => setSelectedCategory(cat.slug)}
                      >
                        {cat.name} ({cat.indicatorCount || 0})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Verified National Indicators Grid */}
              <div>
                <SectionHeading
                  kicker="Verified Statistics"
                  title="Published National Indicators"
                  description="Only admin-verified, source-attributed national indicators are displayed. Unverified or missing periods are never estimated."
                  actionHref="/explore"
                  actionLabel="Open Indicator Directory"
                />

                {featuredIndicators.length === 0 ? (
                  <EmptyState
                    title="No verified indicators available for this selection"
                    message={
                      selectedCategory === "all"
                        ? "The backend currently has zero verified indicator observations published. Once indicators are verified in the CIVIQ backend, they appear here automatically."
                        : "This domain does not yet have verified indicator observations in the database."
                    }
                    actionHref={selectedCategory === "all" ? "/explore" : undefined}
                    actionLabel={selectedCategory === "all" ? "Explore Categories" : undefined}
                    onAction={selectedCategory !== "all" ? () => setSelectedCategory("all") : undefined}
                  />
                ) : (
                  <div className="grid-3">
                    {featuredIndicators.slice(0, 9).map((ind) => {
                      const trendMeta = TREND_BADGE_MAP[ind.trend] || TREND_BADGE_MAP.UNKNOWN;
                      const changeText = formatTrendChange(ind);
                      return (
                        <article
                          key={ind._id || ind.slug}
                          className="civiq-card civiq-card-hover"
                          style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.9rem" }}
                        >
                          <div>
                            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.45rem", marginBottom: "0.65rem" }}>
                              {ind.category?.name && (
                                <span className="civiq-badge civiq-badge-muted" style={{ fontSize: "0.72rem" }}>
                                  {ind.category.name}
                                </span>
                              )}
                              <span className={`civiq-badge ${trendMeta.className}`} style={{ fontSize: "0.72rem" }}>
                                {trendMeta.label}
                              </span>
                            </div>

                            <h3 className="civiq-h3" style={{ fontSize: "1.06rem", marginBottom: "0.45rem" }}>
                              <Link href={`/indicators/${ind.slug}`} style={{ color: "var(--civiq-navy)" }}>
                                {ind.name}
                              </Link>
                            </h3>

                            <div style={{ fontSize: "1.65rem", fontWeight: 800, color: "var(--civiq-red)", lineHeight: 1.15, marginBottom: "0.35rem" }}>
                              {formatIndicatorValue(ind.value, ind.unit)}
                            </div>

                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", fontSize: "0.78rem", color: "var(--civiq-text-muted)", marginBottom: "0.6rem" }}>
                              <span>Period: {ind.periodLabel || ind.reportingYear || "Unavailable"}</span>
                              {changeText && <span>• {changeText}</span>}
                            </div>

                            {ind.shortDescription && (
                              <p style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)", lineHeight: 1.5 }}>
                                {ind.shortDescription}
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
                                fontSize: "0.84rem",
                                fontWeight: 700,
                                color: "var(--civiq-red)",
                              }}
                            >
                              <span>View history & state comparison</span>
                              <ArrowRightIcon size={14} />
                            </Link>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Historical National Trends */}
              <div>
                <SectionHeading
                  kicker="Longitudinal Data"
                  title="National Historical Trends"
                  description="Chronological verified national observations plotted directly from backend series."
                />

                {filteredTrends.length === 0 ? (
                  <EmptyState
                    title="No national historical series available"
                    message="Historical trend charts appear once verified national indicator observations are recorded."
                  />
                ) : (
                  <div className="grid-2">
                    {filteredTrends.slice(0, 4).map((series) => {
                      const ind = series.indicator || {};
                      const obsList = Array.isArray(series.observations) ? series.observations : [];
                      const chartData = obsList.map((o) => ({
                        period: o.periodLabel || String(o.reportingYear),
                        value: o.value,
                      }));
                      const latestObs = obsList[obsList.length - 1];
                      const chartUnit = ind.unit === "%" ? "%" : ind.unit ? ` ${ind.unit}` : "";
                      const trendDir =
                        typeof series.trend === "string"
                          ? series.trend
                          : series.trend?.trend || "UNKNOWN";
                      const trendChangePct =
                        typeof series.trend === "object" &&
                        series.trend !== null &&
                        series.trend.changePercentage !== null &&
                        series.trend.changePercentage !== undefined
                          ? ` (${Number(series.trend.changePercentage) > 0 ? "+" : ""}${Number(series.trend.changePercentage).toFixed(1)}%)`
                          : "";

                      return (
                        <div key={ind._id || ind.slug}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.45rem" }}>
                            <span className="civiq-badge civiq-badge-muted" style={{ fontSize: "0.72rem" }}>
                              {ind.category?.name || "National Indicator"}
                            </span>
                            {ind.slug && (
                              <Link
                                href={`/indicators/${ind.slug}`}
                                style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--civiq-red)" }}
                              >
                                Full indicator details &rarr;
                              </Link>
                            )}
                          </div>
                          <div className="civiq-card" style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                            <div>
                              <h3 className="civiq-h3" style={{ fontSize: "1.08rem" }}>{ind.name}</h3>
                              <p style={{ fontSize: "0.82rem", color: "var(--civiq-text-muted)", marginTop: "0.18rem" }}>
                                {obsList.length} verified observation{obsList.length === 1 ? "" : "s"} • {series.periodType || "ANNUAL"} • Trend: {trendDir}
                                {trendChangePct}
                              </p>
                            </div>
                            <AreaLineChart
                              data={chartData}
                              xKey="period"
                              yKey="value"
                              primaryLabel={ind.name || "Value"}
                              unit={chartUnit}
                              height={220}
                            />
                            <div style={{ borderTop: "1px solid #F1ECE4", paddingTop: "0.65rem" }}>
                              <SourceAttribution
                                sourceName={latestObs?.sourceName}
                                sourceUrl={latestObs?.sourceUrl}
                                verificationStatus="VERIFIED"
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Domain Coverage & Recent Verified Updates */}
              <div className="grid-2">
                <div className="civiq-card" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                    <UsersIcon size={20} />
                    <h3 className="civiq-h3">Domain Coverage & Readiness</h3>
                  </div>
                  <p style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)" }}>
                    Active indicator categories tracked across India: Population, Economy, Education, Healthcare, Environment, Infrastructure, and Governance.
                  </p>

                  {progressItems.length > 0 ? (
                    <HorizontalProgressList items={progressItems} />
                  ) : (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                      {categories.map((c) => (
                        <span key={c.slug} className="civiq-badge civiq-badge-muted">
                          {c.name} ({c.indicatorCount || 0})
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="civiq-card" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                    <BookOpenIcon size={20} />
                    <h3 className="civiq-h3">Recent Verified Updates</h3>
                  </div>

                  {latestObservations.length === 0 ? (
                    <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)" }}>
                      No recent verified observations have been recorded yet. All values shown across CIVIQ strictly originate from verified database observations.
                    </p>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {latestObservations.slice(0, 6).map((obs) => (
                        <div
                          key={obs._id}
                          style={{
                            padding: "0.75rem 0.9rem",
                            borderRadius: "10px",
                            border: "1px solid var(--civiq-border)",
                            background: "var(--civiq-cream)",
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.35rem",
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                            <strong style={{ fontSize: "0.9rem", color: "var(--civiq-navy)" }}>
                              {obs.indicator?.slug ? (
                                <Link href={`/indicators/${obs.indicator.slug}`}>
                                  {obs.indicator.name}
                                </Link>
                              ) : (
                                "Verified Observation"
                              )}
                            </strong>
                            <span style={{ fontWeight: 800, color: "var(--civiq-red)", fontSize: "0.9rem" }}>
                              {formatIndicatorValue(obs.value, obs.unit || obs.indicator?.unit)}
                            </span>
                          </div>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", fontSize: "0.76rem", color: "var(--civiq-text-muted)" }}>
                            <span>{obs.geographyLevel === "NATIONAL" ? "All India" : obs.state || obs.stateCode}</span>
                            <span>• {obs.periodLabel || obs.reportingYear}</span>
                            {obs.sourceName && <span>• {obs.sourceName}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* State Coverage Summary */}
              {states.length > 0 && (
                <div className="civiq-card-cream">
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                    <div>
                      <h3 className="civiq-h3">Verified State &amp; UT Coverage</h3>
                      <p style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)" }}>
                        States and Union Territories currently holding verified indicator observations.
                      </p>
                    </div>
                    <Link href="/map" className="btn-secondary btn-sm">
                      Interactive Map of India
                    </Link>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
                    {states.map((st) => (
                      <span key={st.stateCode} className="civiq-badge civiq-badge-navy" style={{ padding: "0.4rem 0.75rem" }}>
                        {st.state} ({st.stateCode}) • {st.indicatorCount} indicator{st.indicatorCount === 1 ? "" : "s"}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Connected Civic Intelligence Modules */}
              <div>
                <SectionHeading
                  kicker="Civic Modules"
                  title="Parliament, Constitution, Rankings & Air Quality"
                  description="Navigate across CIVIQ's unified reference and intelligence workspaces."
                />
                <div className="grid-3">
                  {[
                    {
                      tag: "Parliament & Governance",
                      title: "Political Leaders & Ruling Party",
                      desc: "Inspect 18th Lok Sabha composition, Union Cabinet portfolios, and party records.",
                      href: "/ruling-pm",
                      cta: "Open Union Government",
                    },
                    {
                      tag: "Constitution & Law",
                      title: "Interactive Constitution Reader",
                      desc: "Read Fundamental Rights, Articles, Schedules, and citizen explanations side by side.",
                      href: "/constitution-book",
                      cta: "Open Constitution Book",
                    },
                    {
                      tag: "Benchmarks & Environment",
                      title: "State Rankings & National AQI",
                      desc: "Compare State/UT indicators, global ranks, and official CPCB air quality tracking.",
                      href: "/ranking",
                      cta: "Open Rankings",
                    },
                  ].map((mod) => (
                    <div
                      key={mod.href}
                      className="civiq-card civiq-card-hover"
                      style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.9rem" }}
                    >
                      <div>
                        <span className="civiq-badge civiq-badge-gold" style={{ fontSize: "0.72rem", marginBottom: "0.55rem" }}>
                          {mod.tag}
                        </span>
                        <h3 className="civiq-h3" style={{ marginBottom: "0.35rem" }}>{mod.title}</h3>
                        <p style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>{mod.desc}</p>
                      </div>
                      <Link
                        href={mod.href}
                        style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.84rem", fontWeight: 700, color: "var(--civiq-red)" }}
                      >
                        <span>{mod.cta}</span>
                        <ArrowRightIcon size={14} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
