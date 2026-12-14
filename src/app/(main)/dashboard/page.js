"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ChartCard, PageHeader, SectionHeading, StatCard } from "@/components/UI";
import {
  AreaLineChart,
  DonutChart,
  HorizontalProgressList,
  VerticalBarChart,
} from "@/components/Charts";
import {
  ArrowRightIcon,
  BookOpenIcon,
  GlobeIcon,
  HeartPulseIcon,
  MapPinIcon,
  ShieldIcon,
  SparklesIcon,
  TrendUpIcon,
  UsersIcon,
} from "@/components/Icons";
import {
  BEYOND_HEADLINES_CATEGORIES,
  DASHBOARD_KPIS,
  ECONOMIC_SECTORS,
  GDP_GROWTH_SERIES,
  HEALTH_EDU_COMPARISON,
  LATEST_CIVIC_UPDATES,
  POPULATION_TREND_SERIES,
  STATE_GDP_TOP,
} from "@/data/nationalData";

function KpiIcon({ id }) {
  if (id === "population") return <UsersIcon size={20} />;
  if (id === "life" || id === "healthcare") return <HeartPulseIcon size={20} />;
  if (id === "literacy") return <BookOpenIcon size={20} />;
  if (id === "aqi") return <ShieldIcon size={20} />;
  return <TrendUpIcon size={20} />;
}

export default function DashboardPage() {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [dateRange, setDateRange] = useState("2019-2025");
  const [compareMetric, setCompareMetric] = useState("both");

  const filteredKpis = useMemo(() => {
    if (categoryFilter === "All") return DASHBOARD_KPIS;
    return DASHBOARD_KPIS.filter((k) => k.category === categoryFilter);
  }, [categoryFilter]);

  const gdpSeries = useMemo(() => {
    if (dateRange === "2021-2025") return GDP_GROWTH_SERIES.slice(2);
    if (dateRange === "3yr") return GDP_GROWTH_SERIES.slice(4);
    return GDP_GROWTH_SERIES;
  }, [dateRange]);

  const popSeries = useMemo(() => {
    if (dateRange === "2021-2025") return POPULATION_TREND_SERIES.slice(4);
    if (dateRange === "3yr") return POPULATION_TREND_SERIES.slice(5);
    return POPULATION_TREND_SERIES;
  }, [dateRange]);

  return (
    <div>
      <PageHeader
        kicker="National Data Intelligence"
        title="India National Dashboard"
        description="A unified analytical workspace tracking macroeconomic indicators, demographic trajectory, state development, healthcare, education, and environmental signals."
        badge={
          <span className="illustrative-note">
            Illustrative mock metrics displayed for UI demonstration &bull; Verify primary datasets via Sources
          </span>
        }
        actions={
          <>
            <Link href="/map" className="btn-secondary btn-sm">
              <MapPinIcon size={15} />
              <span>State Map View</span>
            </Link>
            <Link href="/ranking" className="btn-primary btn-sm">
              <GlobeIcon size={15} />
              <span>Global Standings</span>
            </Link>
          </>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
        {/* Filter Controls */}
        <div
          className="civiq-card"
          style={{
            marginBottom: "1.75rem",
            padding: "1rem 1.25rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>
              Category:
            </span>
            <div className="civiq-tabs">
              {["All", "Economy", "Demographics", "Social", "Environment"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`civiq-tab ${categoryFilter === cat ? "active" : ""}`}
                  onClick={() => setCategoryFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
            <label htmlFor="dash-range" style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-text-muted)" }}>
              Time Horizon:
            </label>
            <select
              id="dash-range"
              className="civiq-select"
              style={{ width: "auto", minWidth: 165 }}
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="2019-2025">Full Series (2019–2025*)</option>
              <option value="2021-2025">Post-2021 Recovery</option>
              <option value="3yr">Recent 3-Year Window</option>
            </select>
          </div>
        </div>

        {/* 9 National Statistics KPIs */}
        <div className="grid-3" style={{ marginBottom: "2.5rem" }}>
          {filteredKpis.map((kpi) => (
            <StatCard
              key={kpi.id}
              icon={<KpiIcon id={kpi.id} />}
              value={kpi.value}
              label={kpi.label}
              meta={kpi.meta}
              tone={kpi.tone}
            />
          ))}
        </div>

        {/* Primary Charts Grid */}
        <SectionHeading
          kicker="Interactive Visualizations"
          title="Economic & Demographic Analytics"
          description="Hover data points and bars to inspect year-over-year performance and structural composition."
        />

        <div className="grid-2" style={{ marginBottom: "1.5rem" }}>
          <ChartCard
            title="GDP Growth Over Time (%)"
            subtitle="Annual real GDP growth vs illustrative long-run benchmark"
            source="National Accounts Illustrative Series"
          >
            <AreaLineChart
              data={gdpSeries}
              xKey="label"
              yKey="value"
              secondaryKey="target"
              primaryLabel="GDP Growth"
              secondaryLabel="Trend Target"
              unit="%"
              color="#B5121B"
              secondaryColor="#D4A017"
            />
          </ChartCard>

          <ChartCard
            title="Population Growth Trajectory (Millions)"
            subtitle="Long-term demographic expansion and urbanization trend"
            source="Census & Demographic Projections (Illustrative)"
          >
            <AreaLineChart
              data={popSeries}
              xKey="label"
              yKey="value"
              primaryLabel="Population"
              unit="M"
              color="#17233B"
            />
          </ChartCard>
        </div>

        <div className="grid-2" style={{ marginBottom: "1.5rem" }}>
          <ChartCard
            title="Economic Sector Contribution (% GVA)"
            subtitle="Services, Industry & Manufacturing, and Agriculture share"
            source="Sectoral Value Added Overview"
          >
            <DonutChart segments={ECONOMIC_SECTORS} centerValue="100%" centerLabel="GVA Mix" />
          </ChartCard>

          <ChartCard
            title="Top State Economies (State GDP)"
            subtitle="Leading Gross State Domestic Product contributors (Illustrative)"
            source="State Directorate Estimates"
          >
            <HorizontalProgressList items={STATE_GDP_TOP} maxOverride={48} />
          </ChartCard>
        </div>

        {/* Healthcare & Education Comparison */}
        <div style={{ marginBottom: "3rem" }}>
          <ChartCard
            title="State-wise Education & Healthcare Index Comparison"
            subtitle="Illustrative composite index (0–100) comparing literacy/education and primary healthcare readiness"
            source="Social Sector Composite Benchmark"
            controls={
              <div className="civiq-tabs">
                {[
                  { id: "both", label: "Both" },
                  { id: "education", label: "Education Only" },
                  { id: "health", label: "Healthcare Only" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`civiq-tab ${compareMetric === m.id ? "active" : ""}`}
                    onClick={() => setCompareMetric(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            }
          >
            <VerticalBarChart
              data={HEALTH_EDU_COMPARISON}
              xKey="label"
              yKey={compareMetric === "health" ? "secondary" : "value"}
              secondaryKey={compareMetric === "both" ? "secondary" : null}
              color={compareMetric === "health" ? "#17233B" : "#B5121B"}
              secondaryColor="#17233B"
              unit=" pts"
            />
            <div style={{ display: "flex", gap: "1.25rem", marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--civiq-text-muted)" }}>
              {compareMetric !== "health" && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                  <span style={{ width: 10, height: 10, borderRadius: 3, background: "#B5121B" }} />
                  Education Index
                </span>
              )}
              {compareMetric !== "education" && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                  <span style={{ width: 10, height: 10, borderRadius: 3, background: "#17233B" }} />
                  Healthcare Index
                </span>
              )}
            </div>
          </ChartCard>
        </div>

        {/* India's Global Position + Economic Overview + State-wise Development */}
        <div className="grid-3" style={{ marginBottom: "3rem" }}>
          <div className="civiq-card">
            <span className="civiq-badge civiq-badge-gold" style={{ marginBottom: "0.75rem" }}>
              Global Position
            </span>
            <h3 className="civiq-h3" style={{ marginBottom: "0.5rem" }}>India&apos;s Global Standing</h3>
            <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", marginBottom: "1rem" }}>
              5th largest economy by nominal GDP, 3rd by purchasing power parity (PPP), and #1 in real-time digital payments volume.
            </p>
            <Link href="/ranking" style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontWeight: 700, fontSize: "0.86rem", color: "var(--civiq-red)" }}>
              <span>Explore International Rankings</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>

          <div className="civiq-card">
            <span className="civiq-badge civiq-badge-navy" style={{ marginBottom: "0.75rem" }}>
              State Development
            </span>
            <h3 className="civiq-h3" style={{ marginBottom: "0.5rem" }}>State-wise Development</h3>
            <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", marginBottom: "1rem" }}>
              Compare state budgets, literacy, primary health centres, Lok Sabha representation, and governance across 28 states &amp; UTs.
            </p>
            <Link href="/map" style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontWeight: 700, fontSize: "0.86rem", color: "var(--civiq-red)" }}>
              <span>Open Interactive India Map</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>

          <div className="civiq-card">
            <span className="civiq-badge civiq-badge-green" style={{ marginBottom: "0.75rem" }}>
              Economic Overview
            </span>
            <h3 className="civiq-h3" style={{ marginBottom: "0.5rem" }}>Macro Resilience</h3>
            <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", marginBottom: "1rem" }}>
              Services account for ~54.6% of GVA while capital expenditure in rail, highways, and renewable grids anchors multi-year growth.
            </p>
            <Link href="/sources" style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontWeight: 700, fontSize: "0.86rem", color: "var(--civiq-red)" }}>
              <span>Methodology &amp; Data Sources</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>
        </div>

        {/* Latest Information Updates */}
        <div className="grid-2" style={{ marginBottom: "3rem" }}>
          <div className="civiq-card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
              <h3 className="civiq-h3">Latest Information Updates</h3>
              <span className="civiq-badge civiq-badge-muted">Civic Bulletins</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {LATEST_CIVIC_UPDATES.map((item) => (
                <div key={item.title} style={{ paddingBottom: "0.9rem", borderBottom: "1px solid #F1ECE4" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                    <span className="civiq-badge civiq-badge-red" style={{ fontSize: "0.7rem", padding: "0.14rem 0.5rem" }}>{item.tag}</span>
                    <span style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>{item.date}</span>
                  </div>
                  <strong style={{ fontSize: "0.95rem", color: "var(--civiq-navy)", display: "block", marginBottom: "0.2rem" }}>
                    {item.title}
                  </strong>
                  <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)" }}>{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="civiq-card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
              <h3 className="civiq-h3">Explore Categories</h3>
              <SparklesIcon size={18} />
            </div>
            <div className="grid-2" style={{ gap: "0.85rem" }}>
              {BEYOND_HEADLINES_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={cat.href}
                  style={{
                    padding: "0.9rem",
                    borderRadius: "12px",
                    background: "var(--civiq-cream)",
                    border: "1px solid var(--civiq-border)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.3rem",
                  }}
                >
                  <strong style={{ fontSize: "0.95rem", color: "var(--civiq-navy)" }}>{cat.title}</strong>
                  <span style={{ fontSize: "0.78rem", color: "var(--civiq-red)", fontWeight: 700 }}>{cat.metric}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
