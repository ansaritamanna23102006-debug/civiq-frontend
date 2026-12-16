"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AreaLineChart, VerticalBarChart } from "@/components/Charts";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  SourceAttribution,
  VerificationBadge,
} from "@/components/DataStates";
import { GlobeIcon, MapPinIcon, ShieldIcon, TrendUpIcon } from "@/components/Icons";
import { PageHeader, SectionHeading, StatCard } from "@/components/UI";
import {
  fetchIndicatorDetail,
  fetchIndicatorHistory,
  fetchIndicatorStates,
  formatCivicDate,
  formatIndicatorValue,
} from "@/services/indicatorService";

export default function IndicatorDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";

  const [detail, setDetail] = useState(null);
  const [historyObs, setHistoryObs] = useState([]);
  const [stateObs, setStateObs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const loadIndicator = useCallback(
    async (signal) => {
      if (!slug) return;
      setLoading(true);
      setError(null);
      try {
        const detailRes = await fetchIndicatorDetail(slug, { signal });
        setDetail(detailRes || null);

        const [histRes, statesRes] = await Promise.all([
          fetchIndicatorHistory(slug, {}, { signal }).catch(() => ({ observations: [] })),
          fetchIndicatorStates(slug, {}, { signal }).catch(() => ({ observations: [] })),
        ]);

        setHistoryObs(
          Array.isArray(histRes?.observations) && histRes.observations.length > 0
            ? histRes.observations
            : Array.isArray(detailRes?.historicalObservations)
              ? detailRes.historicalObservations
              : []
        );
        setStateObs(Array.isArray(statesRes?.observations) ? statesRes.observations : []);
      } catch (err) {
        if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
        setError(err);
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [slug]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadIndicator(controller.signal);
    return () => controller.abort();
  }, [loadIndicator, reloadTick]);

  const indicator = detail?.indicator || null;
  const latestObservation = detail?.latestObservation || null;

  const historyChartData = useMemo(() => {
    return historyObs.map((obs) => ({
      period: obs.periodLabel || String(obs.reportingYear),
      value: obs.value,
    }));
  }, [historyObs]);

  const latestStateChartData = useMemo(() => {
    if (!stateObs.length) return [];
    const latestByCode = new Map();
    for (const obs of stateObs) {
      const code = obs.stateCode || obs.state;
      if (code && !latestByCode.has(code)) {
        latestByCode.set(code, obs);
      }
    }
    return Array.from(latestByCode.values())
      .slice(0, 10)
      .map((obs) => ({
        label: obs.stateCode || obs.state,
        value: obs.value,
      }));
  }, [stateObs]);

  if (loading) {
    return (
      <section className="civiq-section-sm">
        <div className="civiq-container" style={{ maxWidth: 1020 }}>
          <LoadingState
            title="Loading indicator details..."
            message="Retrieving verified national snapshot, historical series, and state observations."
          />
        </div>
      </section>
    );
  }

  if (error) {
    const isNotFound = error.status === 404;
    return (
      <section className="civiq-section-sm">
        <div className="civiq-container" style={{ maxWidth: 1020 }}>
          {isNotFound ? (
            <EmptyState
              title="No verified data available for this indicator"
              message={error.message || "This indicator currently has no published verified observations."}
              actionHref="/explore"
              actionLabel="Back to Explore Indicators"
            />
          ) : (
            <ErrorState
              title="Unable to load indicator details"
              message={error.message}
              details={error.details}
              status={error.status}
              onRetry={() => setReloadTick((t) => t + 1)}
            />
          )}
        </div>
      </section>
    );
  }

  if (!indicator) {
    return (
      <section className="civiq-section-sm">
        <div className="civiq-container" style={{ maxWidth: 1020 }}>
          <EmptyState
            title="Indicator unavailable"
            message="No verified indicator details were returned."
            actionHref="/explore"
            actionLabel="Browse Indicators"
          />
        </div>
      </section>
    );
  }

  const primarySourceName =
    latestObservation?.sourceName || indicator.sourceName || indicator.sourceOrganization;
  const primarySourceUrl = latestObservation?.sourceUrl || indicator.sourceUrl;
  const chartUnit = indicator.unit === "%" ? "%" : indicator.unit ? ` ${indicator.unit}` : "";
  const changeDisplay =
    indicator.changePercentage !== null && indicator.changePercentage !== undefined
      ? `${Number(indicator.changePercentage) > 0 ? "+" : ""}${Number(indicator.changePercentage).toFixed(1)}%`
      : indicator.trend || "Baseline";

  return (
    <>
      <PageHeader
        kicker={indicator.category?.name || "Development Indicator"}
        title={indicator.name}
        description={indicator.shortDescription || indicator.description}
        badge={
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <VerificationBadge
              status={latestObservation?.verificationStatus || indicator.verificationStatus}
              verifiedAt={latestObservation?.verifiedAt || indicator.verifiedAt}
            />
            <span className="civiq-badge civiq-badge-muted">{indicator.dataType}</span>
            <span className="civiq-badge civiq-badge-navy">{indicator.geographyLevel || "NATIONAL"}</span>
          </div>
        }
        actions={
          <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
            <Link href="/explore" className="btn-secondary btn-sm">
              &larr; Explore Indicators
            </Link>
            <Link href="/dashboard" className="btn-primary btn-sm">
              India Dashboard
            </Link>
          </div>
        }
      />

      <section className="civiq-section-sm">
        <div className="civiq-container" style={{ maxWidth: 1080, display: "flex", flexDirection: "column", gap: "2.25rem" }}>
          {/* Latest Snapshot Cards */}
          <div className="stat-grid">
            <StatCard
              icon={<ShieldIcon size={21} />}
              value={formatIndicatorValue(
                latestObservation?.value ?? indicator.value,
                latestObservation?.unit || indicator.unit
              )}
              label={`Latest Verified (${latestObservation?.periodLabel || indicator.periodLabel || latestObservation?.reportingYear || indicator.reportingYear || "Latest"})`}
              meta={latestObservation?.geographyLevel || "NATIONAL"}
              tone="red"
            />
            <StatCard
              icon={<TrendUpIcon size={21} />}
              value={changeDisplay}
              label={`Trend (${indicator.trend || "UNKNOWN"})`}
              meta="Calculated"
              tone="green"
            />
            <StatCard
              icon={<GlobeIcon size={21} />}
              value={historyObs.length}
              label="Verified National Periods"
              meta={indicator.periodType || "SERIES"}
              tone="navy"
            />
            <StatCard
              icon={<MapPinIcon size={21} />}
              value={stateObs.length}
              label="State & UT Observations"
              meta="Sub-national"
              tone="gold"
            />
          </div>

          {/* Primary Source Attribution */}
          <div className="civiq-card-cream" style={{ padding: "1.1rem 1.35rem" }}>
            <SourceAttribution
              sourceName={primarySourceName}
              sourceUrl={primarySourceUrl}
              verificationStatus={latestObservation?.verificationStatus || indicator.verificationStatus}
              verifiedAt={latestObservation?.verifiedAt || indicator.verifiedAt}
              note={
                indicator.previousValue !== null && indicator.previousValue !== undefined
                  ? `Prior period baseline: ${formatIndicatorValue(indicator.previousValue, indicator.unit)}`
                  : undefined
              }
            />
          </div>

          {/* Historical Chart & Table */}
          <div>
            <SectionHeading
              kicker="Time Series"
              title="Verified National History"
              description="Chronological verified observations for India."
            />

            {historyObs.length === 0 ? (
              <EmptyState
                title="No historical national series available"
                message="Only current or sub-national observations exist for this indicator."
              />
            ) : (
              <div className="grid-2">
                <div className="civiq-card" style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  <h3 className="civiq-h3" style={{ fontSize: "1.05rem" }}>
                    Trend Over Reporting Periods
                  </h3>
                  <AreaLineChart
                    data={historyChartData}
                    xKey="period"
                    yKey="value"
                    primaryLabel={indicator.name}
                    unit={chartUnit}
                    height={230}
                  />
                </div>

                <div className="civiq-card" style={{ overflowX: "auto" }}>
                  <h3 className="civiq-h3" style={{ fontSize: "1.05rem", marginBottom: "0.75rem" }}>
                    Observation Records ({historyObs.length})
                  </h3>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.86rem" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--civiq-border)", textAlign: "left", color: "var(--civiq-text-muted)" }}>
                        <th style={{ padding: "0.5rem 0.4rem" }}>Period</th>
                        <th style={{ padding: "0.5rem 0.4rem" }}>Value</th>
                        <th style={{ padding: "0.5rem 0.4rem" }}>Source</th>
                        <th style={{ padding: "0.5rem 0.4rem" }}>Verified</th>
                      </tr>
                    </thead>
                    <tbody>
                      {historyObs.map((obs) => (
                        <tr key={obs._id} style={{ borderBottom: "1px solid #F1ECE4" }}>
                          <td style={{ padding: "0.55rem 0.4rem", fontWeight: 600 }}>
                            {obs.periodLabel || obs.reportingYear}
                          </td>
                          <td style={{ padding: "0.55rem 0.4rem", fontWeight: 700, color: "var(--civiq-navy)" }}>
                            {formatIndicatorValue(obs.value, obs.unit || indicator.unit)}
                          </td>
                          <td style={{ padding: "0.55rem 0.4rem", color: "var(--civiq-text-muted)" }}>
                            {obs.sourceName || primarySourceName || "Verified Source"}
                          </td>
                          <td style={{ padding: "0.55rem 0.4rem", color: "var(--civiq-text-muted)" }}>
                            {formatCivicDate(obs.verifiedAt) || obs.verificationStatus}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* State / UT Observations */}
          <div>
            <SectionHeading
              kicker="Regional Coverage"
              title="State & Union Territory Observations"
              description="Verified state-level measurements recorded for this indicator."
            />

            {stateObs.length === 0 ? (
              <EmptyState
                title="No state-level observations verified yet"
                message="No sub-national observations have been published for this indicator."
              />
            ) : (
              <div className="grid-2">
                {latestStateChartData.length > 0 && (
                  <div className="civiq-card">
                    <h3 className="civiq-h3" style={{ fontSize: "1.05rem", marginBottom: "0.75rem" }}>
                      State Comparison Snapshot
                    </h3>
                    <VerticalBarChart
                      data={latestStateChartData}
                      xKey="label"
                      yKey="value"
                      unit={chartUnit}
                      height={240}
                    />
                  </div>
                )}

                <div className="civiq-card" style={{ overflowX: "auto" }}>
                  <h3 className="civiq-h3" style={{ fontSize: "1.05rem", marginBottom: "0.75rem" }}>
                    Verified State Records ({stateObs.length})
                  </h3>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.86rem" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--civiq-border)", textAlign: "left", color: "var(--civiq-text-muted)" }}>
                        <th style={{ padding: "0.5rem 0.4rem" }}>State / UT</th>
                        <th style={{ padding: "0.5rem 0.4rem" }}>Period</th>
                        <th style={{ padding: "0.5rem 0.4rem" }}>Value</th>
                        <th style={{ padding: "0.5rem 0.4rem" }}>Source</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stateObs.map((obs) => (
                        <tr key={obs._id} style={{ borderBottom: "1px solid #F1ECE4" }}>
                          <td style={{ padding: "0.55rem 0.4rem", fontWeight: 600 }}>
                            {obs.state} ({obs.stateCode})
                          </td>
                          <td style={{ padding: "0.55rem 0.4rem", color: "var(--civiq-text-muted)" }}>
                            {obs.periodLabel || obs.reportingYear}
                          </td>
                          <td style={{ padding: "0.55rem 0.4rem", fontWeight: 700, color: "var(--civiq-navy)" }}>
                            {formatIndicatorValue(obs.value, obs.unit || indicator.unit)}
                          </td>
                          <td style={{ padding: "0.55rem 0.4rem", color: "var(--civiq-text-muted)" }}>
                            {obs.sourceName || primarySourceName || "Verified"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Methodology & Definition */}
          <div className="civiq-card" style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <h2 className="civiq-h3">Definition, Methodology & Limitations</h2>
            {indicator.description && (
              <p style={{ fontSize: "0.94rem", color: "var(--civiq-text)", lineHeight: 1.65 }}>
                {indicator.description}
              </p>
            )}
            {indicator.methodology && (
              <div>
                <strong style={{ fontSize: "0.86rem", color: "var(--civiq-navy)" }}>Methodology</strong>
                <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.6, marginTop: "0.2rem" }}>
                  {indicator.methodology}
                </p>
              </div>
            )}
            {indicator.limitations && (
              <div>
                <strong style={{ fontSize: "0.86rem", color: "var(--civiq-navy)" }}>Limitations</strong>
                <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.6, marginTop: "0.2rem" }}>
                  {indicator.limitations}
                </p>
              </div>
            )}
            {indicator.notes && (
              <div>
                <strong style={{ fontSize: "0.86rem", color: "var(--civiq-navy)" }}>Notes</strong>
                <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.6, marginTop: "0.2rem" }}>
                  {indicator.notes}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
