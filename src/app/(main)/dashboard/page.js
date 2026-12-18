"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AreaLineChart } from "@/components/Charts";
import { ErrorState, LoadingState } from "@/components/DataStates";
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenIcon,
  FileTextIcon,
  GlobeIcon,
  MapPinIcon,
  SparklesIcon,
  TrendUpIcon,
  UsersIcon,
  WindIcon,
} from "@/components/Icons";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { PROMISES_DATA } from "@/data/accountabilityData";
import {
  ECONOMIC_CHARTS,
  INFRASTRUCTURE_CHARTS,
  LITERACY_SERIES,
  POPULATION_CHARTS,
} from "@/data/historyStatsData";
import { formatIndicatorValue } from "@/lib/formatters";
import { fetchAqiOverview } from "@/services/aqiService";
import {
  fetchDashboardOverview,
  fetchDashboardRecentUpdates,
  fetchDashboardSummary,
  fetchDashboardMacro,
  fetchDashboardTrends,
  fetchLiveMacro,
} from "@/services/dashboardService";
import {
  fetchEconomyOverview,
  fetchEconomySectors,
  fetchMapOverview,
  fetchRulingPartyOverview,
} from "@/services/economyService";

const CHART_SERIES_NOMINAL_GDP =
  ECONOMIC_CHARTS.find((c) => c.id === "nominal-gdp")?.series?.[0]?.data || [];
const CHART_SERIES_REAL_GROWTH =
  ECONOMIC_CHARTS.find((c) => c.id === "real-gdp-growth")?.series?.[0]?.data || [];
const CHART_SERIES_CPI =
  ECONOMIC_CHARTS.find((c) => c.id === "inflation-cpi")?.series?.[0]?.data || [];
const CHART_SERIES_SECTORS = ECONOMIC_CHARTS.find((c) => c.id === "sector-contribution");
const CHART_SERIES_POPULATION =
  POPULATION_CHARTS.find((c) => c.id === "population-total")?.series?.[0]?.data || [];
const CHART_SERIES_LITERACY =
  LITERACY_SERIES.find((c) => c.id === "literacy-overall-gender")?.series?.[0]?.data || [];
const CHART_SERIES_RENEWABLES =
  INFRASTRUCTURE_CHARTS.find((c) => c.id === "infra-renewables")?.series?.[0]?.data || [];

function getLastVal(series, fallback = null) {
  if (!Array.isArray(series) || !series.length) return fallback;
  return series[series.length - 1];
}

// IMF {year, value} points -> chart {label, value}; null when the feed is unavailable.
function imfSeries(points, scale = 1) {
  if (!Array.isArray(points) || !points.length) return null;
  return points.map((p) => ({ label: String(p.year), value: Math.round((p.value / scale) * 100) / 100 }));
}

function findLiveIndicator(pool = [], patterns = []) {
  return pool.find((item) => {
    const hay = `${item?.name || ""} ${item?.slug || ""} ${item?.category?.slug || ""}`.toLowerCase();
    return patterns.some((pat) => hay.includes(pat));
  });
}

function formatLiveDelta(ind) {
  if (ind?.changePercentage === null || ind?.changePercentage === undefined) {
    return { text: "Live DB observation", tone: "neutral" };
  }
  const num = Number(ind.changePercentage);
  if (Number.isNaN(num)) return { text: "Live DB observation", tone: "neutral" };
  const sign = num > 0 ? "+" : "";
  return {
    text: `${sign}${num.toFixed(1)}% vs prior period`,
    tone: num >= 0 ? "positive" : "alert",
  };
}

function formatShortDate(value) {
  if (!value) return "Live API";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function SectorDonutVisual({ segments = [], centerHeadline = "", centerSub = "" }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const total = segments.reduce((sum, seg) => sum + seg.value, 0) || 1;
  const radius = 64;
  const strokeWidth = 34;
  const size = 188;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulative = 0;

  return (
    <div className="civiq-dash-donut-wrap">
      <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-label="Sector-wise GDP chart">
          {segments.map((seg, idx) => {
            const fraction = seg.value / total;
            const dash = fraction * circumference;
            const offset = -cumulative * circumference;
            const midFraction = cumulative + fraction / 2;
            const midAngleRad = (midFraction * 360 - 90) * (Math.PI / 180);
            const labelX = cx + Math.cos(midAngleRad) * radius;
            const labelY = cy + Math.sin(midAngleRad) * radius;
            cumulative += fraction;

            return (
              <g
                key={seg.label}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={hoverIdx === idx ? strokeWidth + 3 : strokeWidth}
                  strokeDasharray={`${Math.max(dash - 1.5, 0)} ${circumference}`}
                  strokeDashoffset={offset}
                  transform={`rotate(-90 ${cx} ${cy})`}
                  style={{ transition: "stroke-width 0.15s ease" }}
                />
                <text
                  x={labelX}
                  y={labelY + 3.5}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill={seg.textColor || "#FFFFFF"}
                  style={{ pointerEvents: "none" }}
                >
                  {seg.value}%
                </text>
              </g>
            );
          })}
        </svg>

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 2rem",
            pointerEvents: "none",
          }}
        >
          <strong
            style={{
              fontFamily: "var(--font-serif), Georgia, serif",
              fontSize: "0.95rem",
              fontWeight: 700,
              color: "var(--civiq-charcoal)",
              lineHeight: 1.15,
            }}
          >
            {hoverIdx !== null ? `${segments[hoverIdx].value}%` : centerHeadline}
          </strong>
          <span style={{ fontSize: "0.68rem", color: "var(--civiq-text-muted)", fontWeight: 600, marginTop: "0.1rem" }}>
            {hoverIdx !== null ? segments[hoverIdx].label : centerSub}
          </span>
        </div>
      </div>

      <div className="civiq-dash-donut-legend">
        {segments.map((seg, idx) => (
          <div
            key={seg.label}
            onMouseEnter={() => setHoverIdx(idx)}
            onMouseLeave={() => setHoverIdx(null)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.55rem",
              fontSize: "0.86rem",
              fontWeight: hoverIdx === idx ? 700 : 600,
              color: "var(--civiq-charcoal)",
              cursor: "pointer",
            }}
          >
            <span className="civiq-dash-donut-swatch" style={{ background: seg.color }} />
            <span>
              {seg.label} &ndash; <strong>{seg.value}%</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardContent() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [gdpRange, setGdpRange] = useState("last5");
  const [reloadTick, setReloadTick] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [payload, setPayload] = useState({
    overview: null,
    summary: null,
    trends: [],
    updates: [],
    economy: null,
    sectors: [],
    aqiOverview: null,
    rulingParty: null,
    mapOverview: null,
<<<<<<< Updated upstream
    macro: null,
=======
    liveMacro: null,
>>>>>>> Stashed changes
  });

  const loadDashboard = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const results = await Promise.allSettled([
        fetchDashboardOverview({ signal }),
        fetchDashboardSummary({ signal }),
        fetchDashboardTrends({ signal }),
        fetchDashboardRecentUpdates({ signal }),
        fetchEconomyOverview({ signal }),
        fetchEconomySectors({ signal }),
        fetchAqiOverview({ signal }),
        fetchRulingPartyOverview({ signal }),
        fetchMapOverview({ signal }),
<<<<<<< Updated upstream
        fetchDashboardMacro({ signal }),
=======
        fetchLiveMacro({ signal }),
>>>>>>> Stashed changes
      ]);

      if (signal?.aborted) return;

      const coreRejected = results.slice(0, 2).every((r) => r.status === "rejected");
      if (coreRejected) {
        const firstErr = results[0].reason || new Error("Unable to connect to CIVIQ backend services.");
        if (firstErr?.name === "AbortError" || firstErr?.code === "ABORTED") return;
        setError(firstErr);
        return;
      }

      const pickVal = (idx) => (results[idx]?.status === "fulfilled" ? results[idx].value : null);

      setPayload({
        overview: pickVal(0) || {},
        summary: pickVal(1) || {},
        trends: Array.isArray(pickVal(2)?.trends) ? pickVal(2).trends : [],
        updates: Array.isArray(pickVal(3)?.updates) ? pickVal(3).updates : [],
        economy: pickVal(4) || {},
        sectors: Array.isArray(pickVal(5)?.sectors) ? pickVal(5).sectors : [],
        aqiOverview: pickVal(6) || null,
        rulingParty: pickVal(7) || null,
        mapOverview: pickVal(8) || null,
<<<<<<< Updated upstream
        macro: pickVal(9) || null,
=======
        liveMacro: pickVal(9) || null,
>>>>>>> Stashed changes
      });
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

  const firstName = useMemo(() => {
    const full = String(user?.fullName || "").trim();
    return full ? full.split(/\s+/)[0] : "";
  }, [user?.fullName]);

  const liveIndicatorPool = useMemo(() => {
    const dashFeatured = Array.isArray(payload.overview?.featuredIndicators)
      ? payload.overview.featuredIndicators
      : [];
    const econFeatured = Array.isArray(payload.economy?.featuredIndicators)
      ? payload.economy.featuredIndicators
      : [];
    return [...dashFeatured, ...econFeatured];
  }, [payload.overview, payload.economy]);

  const kpiCards = useMemo(() => {
    // IMF WEO (2025/2026) wins over the DB indicators, which may hold older years.
    const imf = payload.macro?.series;
    const gdpSeries = imfSeries(imf?.gdp) || CHART_SERIES_NOMINAL_GDP;
    const growthSeries = imfSeries(imf?.realGrowth) || CHART_SERIES_REAL_GROWTH;
    const infSeries = imfSeries(imf?.inflation) || CHART_SERIES_CPI;
    const popSeries = imfSeries(imf?.population, 10) || CHART_SERIES_POPULATION; // million -> crore
    const econSource = imf?.gdp?.length ? "IMF WEO" : "World Bank WDI";
    const popSource = imf?.population?.length ? "IMF WEO estimate" : "Census";

<<<<<<< Updated upstream
    const liveGdp = imf?.gdp?.length ? null : findLiveIndicator(liveIndicatorPool, ["nominal gdp", "gdp"]);
    const livePop = imf?.population?.length ? null : findLiveIndicator(liveIndicatorPool, ["population"]);
    const liveLit = findLiveIndicator(liveIndicatorPool, ["literacy"]);
    const liveInf = imf?.inflation?.length ? null : findLiveIndicator(liveIndicatorPool, ["inflation", "cpi"]);

    const refGdpLast = getLastVal(gdpSeries, { label: "2024", value: 3760 });
    const refGdpPrev = gdpSeries[gdpSeries.length - 2] || { label: "2023", value: 3550 };
=======
    const wb = payload.liveMacro?.kpis;
    const wbGdp = wb?.gdp;
    const wbPop = wb?.population;
    const wbLit = wb?.literacy;
    const wbInf = wb?.inflation;

    const refGdpLast = getLastVal(CHART_SERIES_NOMINAL_GDP, { label: "2024", value: 3760 });
    const refGdpPrev = CHART_SERIES_NOMINAL_GDP[CHART_SERIES_NOMINAL_GDP.length - 2] || { label: "2023", value: 3550 };
>>>>>>> Stashed changes
    const gdpYoY =
      refGdpPrev?.value
        ? (((refGdpLast.value - refGdpPrev.value) / refGdpPrev.value) * 100).toFixed(1)
        : null;
    const realGrowthLast = getLastVal(growthSeries, { label: "2024", value: 7.1 });

    const refPopLast = getLastVal(popSeries, { label: "2011", value: 121.09 });
    const refPopPrev = popSeries[popSeries.length - 2] || { label: "2001", value: 102.87 };
    const popDecadal =
      refPopPrev?.value
        ? (((refPopLast.value - refPopPrev.value) / refPopPrev.value) * 100).toFixed(1)
        : null;

    const refLitLast = getLastVal(CHART_SERIES_LITERACY, { label: "2011", value: 74.04 });
    const refLitPrev = CHART_SERIES_LITERACY[CHART_SERIES_LITERACY.length - 2] || { label: "2001", value: 64.83 };
    const litDiff = (refLitLast.value - refLitPrev.value).toFixed(2);

    const refInfLast = getLastVal(infSeries, { label: "2024", value: 5.0 });
    const refInfPrev = infSeries[infSeries.length - 2] || { label: "2023", value: 5.6 };
    const infDiff = (refInfLast.value - refInfPrev.value).toFixed(1);

    return [
      {
        key: "gdp",
        label: t("India's GDP (Nominal)"),
        icon: TrendUpIcon,
        tone: "red",
        value: liveGdp
          ? formatIndicatorValue(liveGdp.value, liveGdp.unit)
          : wbGdp
            ? `$${Number(wbGdp.valueUsdBn).toLocaleString("en-IN")} Bn`
            : `$${Number(refGdpLast.value).toLocaleString("en-IN")} Bn`,
        period: liveGdp
          ? `(${liveGdp.periodLabel || liveGdp.reportingYear || "Reported"}, ${liveGdp.sourceName || "Verified DB"})`
<<<<<<< Updated upstream
          : `(${refGdpLast.label}, ${econSource})`,
=======
          : wbGdp
            ? `(${wbGdp.year}, World Bank Live API)`
            : `(${refGdpLast.label}, World Bank Benchmark)`,
>>>>>>> Stashed changes
        deltaText: liveGdp
          ? formatLiveDelta(liveGdp).text
          : wbGdp
            ? `${wbGdp.yoyPct >= 0 ? "▲ +" : "▼ "}${wbGdp.yoyPct}% YoY • Real ${wbGdp.realGrowthPct ?? "—"}%`
            : `▲ +${gdpYoY}% vs ${refGdpPrev.label} • Real ${realGrowthLast.value}%`,
        deltaTone: liveGdp ? formatLiveDelta(liveGdp).tone : wbGdp?.yoyPct >= 0 ? "positive" : "alert",
      },
      {
        key: "population",
        label: t("Population"),
        icon: UsersIcon,
        tone: "gold",
        value: livePop
          ? formatIndicatorValue(livePop.value, livePop.unit)
          : wbPop
            ? `${wbPop.valueCrore} Crore`
            : `${refPopLast.value} Crore`,
        period: livePop
          ? `(${livePop.periodLabel || livePop.reportingYear || "Reported"}, ${livePop.sourceName || "Verified DB"})`
<<<<<<< Updated upstream
          : `(${refPopLast.label}, ${popSource})`,
        deltaText: livePop
          ? formatLiveDelta(livePop).text
          : `▲ +${popDecadal}% vs ${refPopPrev.label}`,
=======
          : wbPop
            ? `(${wbPop.year}, World Bank / UN Live)`
            : `(Census ${refPopLast.label}, RGI)`,
        deltaText: livePop
          ? formatLiveDelta(livePop).text
          : wbPop
            ? `${wbPop.yoyPct >= 0 ? "▲ +" : "▼ "}${wbPop.yoyPct}% vs ${wbPop.year - 1}`
            : `▲ +${popDecadal}% vs ${refPopPrev.label} Census`,
>>>>>>> Stashed changes
        deltaTone: livePop ? formatLiveDelta(livePop).tone : "positive",
      },
      {
        key: "literacy",
        label: t("Literacy Rate"),
        icon: BookOpenIcon,
        tone: "gold",
        value: liveLit
          ? formatIndicatorValue(liveLit.value, liveLit.unit)
          : wbLit
            ? `${wbLit.valuePct}%`
            : `${refLitLast.value}%`,
        period: liveLit
          ? `(${liveLit.periodLabel || liveLit.reportingYear || "Reported"}, ${liveLit.sourceName || "Verified DB"})`
          : wbLit
            ? `(${wbLit.year}, World Bank Live API)`
            : `(Census ${refLitLast.label}, Age 7+)`,
        deltaText: liveLit
          ? formatLiveDelta(liveLit).text
          : wbLit && wbLit.diffPp !== null
            ? `${wbLit.diffPp >= 0 ? "▲ +" : "▼ "}${wbLit.diffPp} pp vs ${wbLit.prevYear}`
            : `▲ +${litDiff} pp vs ${refLitPrev.label}`,
        deltaTone: liveLit ? formatLiveDelta(liveLit).tone : wbLit?.diffPp >= 0 ? "positive" : "neutral",
      },
      {
        key: "inflation",
        label: t("Inflation (CPI)"),
        icon: AwardIcon,
        tone: "red",
        value: liveInf
          ? formatIndicatorValue(liveInf.value, liveInf.unit)
          : wbInf
            ? `${Number(wbInf.valuePct).toFixed(2)}%`
            : `${Number(refInfLast.value).toFixed(1)}%`,
        period: liveInf
          ? `(${liveInf.periodLabel || liveInf.reportingYear || "Reported"}, ${liveInf.sourceName || "Verified DB"})`
<<<<<<< Updated upstream
          : `(${refInfLast.label}, ${econSource})`,
=======
          : wbInf
            ? `(${wbInf.year}, World Bank Live API)`
            : `(${refInfLast.label}, World Bank Benchmark)`,
>>>>>>> Stashed changes
        deltaText: liveInf
          ? formatLiveDelta(liveInf).text
          : wbInf && wbInf.diffPp !== null
            ? `${wbInf.diffPp > 0 ? `▲ +${wbInf.diffPp}` : `▼ ${wbInf.diffPp}`} pp vs ${wbInf.prevYear}`
            : `${Number(infDiff) > 0 ? `▲ +${infDiff}` : `▼ ${infDiff}`} pp vs ${refInfPrev.label}`,
        deltaTone: liveInf
          ? formatLiveDelta(liveInf).tone
          : wbInf
            ? wbInf.diffPp <= 0
              ? "positive"
              : "alert"
            : Number(infDiff) <= 0
              ? "positive"
              : "alert",
      },
    ];
<<<<<<< Updated upstream
  }, [liveIndicatorPool, payload.macro]);

  const gdpTrendModel = useMemo(() => {
    const imfGdp = imfSeries(payload.macro?.series?.gdp);
    const dbGdpTrend = imfGdp ? null : payload.trends.find((t) =>
      String(t?.indicator?.name || "").toLowerCase().includes("gdp")
=======
  }, [liveIndicatorPool, payload.liveMacro, t]);

  const gdpTrendModel = useMemo(() => {
    const dbGdpTrend = payload.trends.find((tItem) =>
      String(tItem?.indicator?.name || "").toLowerCase().includes("gdp")
>>>>>>> Stashed changes
    );

    if (dbGdpTrend && Array.isArray(dbGdpTrend.observations) && dbGdpTrend.observations.length > 0) {
      const obs = dbGdpTrend.observations;
      const sliced =
        gdpRange === "last5" ? obs.slice(-5) : gdpRange === "post1991" ? obs.slice(-10) : obs;
      const lastPoint = obs[obs.length - 1];
      return {
        headline: formatIndicatorValue(lastPoint.value, dbGdpTrend.indicator?.unit || ""),
        subtext: `${dbGdpTrend.indicator?.name || "Verified GDP Series"} (${lastPoint.periodLabel || lastPoint.reportingYear})`,
        unit: dbGdpTrend.indicator?.unit ? ` ${dbGdpTrend.indicator.unit}` : "",
        data: sliced.map((o) => ({
          label: o.periodLabel || String(o.reportingYear),
          value: o.value,
        })),
      };
    }

<<<<<<< Updated upstream
    const base = imfGdp || CHART_SERIES_NOMINAL_GDP;
=======
    const wbSeries = Array.isArray(payload.liveMacro?.gdpTrendUsdBn) && payload.liveMacro.gdpTrendUsdBn.length >= 5
      ? payload.liveMacro.gdpTrendUsdBn
      : null;

    if (wbSeries) {
      const filtered =
        gdpRange === "last5" ? wbSeries.slice(-5) : gdpRange === "post1991" ? wbSeries.slice(-10) : wbSeries;
      const latest = wbSeries[wbSeries.length - 1];
      const prev = wbSeries[wbSeries.length - 2];
      const yoy = prev?.value ? (((latest.value - prev.value) / prev.value) * 100).toFixed(1) : "—";
      return {
        headline: `$${Number(latest.value).toLocaleString("en-IN")} Bn`,
        subtext: `+${yoy}% (YoY ${prev.label}→${latest.label}) • World Bank Live API`,
        unit: " USD Bn",
        data: filtered,
      };
    }

    const base = CHART_SERIES_NOMINAL_GDP;
>>>>>>> Stashed changes
    const filtered =
      gdpRange === "last5"
        ? base.slice(-5)
        : gdpRange === "post1991"
          ? base.filter((d) => Number(d.label) >= 1991)
          : base;

    const latest = base[base.length - 1] || { label: "2024", value: 3760 };
    const prev = base[base.length - 2] || { label: "2023", value: 3550 };
    const yoy = (((latest.value - prev.value) / prev.value) * 100).toFixed(1);

    return {
      headline: `$${Number(latest.value).toLocaleString("en-IN")} Bn`,
<<<<<<< Updated upstream
      subtext: `+${yoy}% (YoY ${prev.label}→${latest.label}) • ${imfGdp ? "IMF WEO" : "World Bank WDI"}`,
      unit: " USD Bn",
      data: filtered,
    };
  }, [payload.trends, payload.macro, gdpRange]);
=======
      subtext: `+${yoy}% (YoY ${prev.label}→${latest.label}) • World Bank Benchmark`,
      unit: " USD Bn",
      data: filtered,
    };
  }, [payload.trends, payload.liveMacro, gdpRange]);
>>>>>>> Stashed changes

  const sectorModel = useMemo(() => {
    const wbSec = payload.liveMacro?.sectors;
    if (wbSec && wbSec.servicesPct > 0) {
      return {
        centerHeadline: gdpTrendModel.headline,
        centerSub: `(${wbSec.year}, Live GDP Share)`,
        sourceLabel: `World Bank Live (% of GDP, ${wbSec.year})`,
        segments: [
          { label: t("Services"), value: wbSec.servicesPct, color: "#A80F19", textColor: "#FFFFFF" },
          { label: t("Industry"), value: wbSec.industryPct, color: "#D69A24", textColor: "#FFFFFF" },
          { label: t("Agriculture"), value: wbSec.agriculturePct, color: "#DFD5C7", textColor: "#171717" },
        ],
      };
    }

    const sSeries = CHART_SERIES_SECTORS?.series || [];
    const latestIdx = (sSeries[0]?.data?.length || 1) - 1;
    const agLast = sSeries[0]?.data?.[latestIdx]?.value ?? 17.8;
    const indLast = sSeries[1]?.data?.[latestIdx]?.value ?? 27.6;
    const srvLast = sSeries[2]?.data?.[latestIdx]?.value ?? 54.7;
    const labelPeriod = sSeries[0]?.data?.[latestIdx]?.label || "2023–24";

    return {
      centerHeadline: gdpTrendModel.headline,
      centerSub: `(FY ${labelPeriod})`,
      sourceLabel: "MoSPI National Accounts (GVA Share)",
      segments: [
<<<<<<< Updated upstream
        { label: "Services", value: srvLast, color: "#D7141E", textColor: "#FFFFFF" },
        { label: "Industry", value: indLast, color: "#E0A526", textColor: "#FFFFFF" },
        { label: "Agriculture", value: agLast, color: "#DFD5C7", textColor: "#171717" },
=======
        { label: t("Services"), value: srvLast, color: "#A80F19", textColor: "#FFFFFF" },
        { label: t("Industry"), value: indLast, color: "#D69A24", textColor: "#FFFFFF" },
        { label: t("Agriculture"), value: agLast, color: "#DFD5C7", textColor: "#171717" },
>>>>>>> Stashed changes
      ],
    };
  }, [payload.liveMacro, gdpTrendModel.headline, t]);

  const goalItems = useMemo(() => {
    const reLatest = getLastVal(CHART_SERIES_RENEWABLES, { label: "2024", value: 203.1 });
    const rePct = Math.min(100, Math.round((Number(reLatest.value) / 500) * 100));
    const litLatest = getLastVal(CHART_SERIES_LITERACY, { label: "2011", value: 74.04 });
    const railPromise = PROMISES_DATA.find((p) => p.id === "p3");

    return [
      {
        title: "Clean Energy",
        desc: "500 GW non-fossil fuel capacity by 2030 (203.1 GW in 2024)",
        pct: rePct,
        image: "/images/cat-technology.jpg",
        href: "/promises",
      },
      {
        title: "Railway Electrification",
        desc: railPromise
          ? "100% broad-gauge route km electrification (95%+ completed)"
          : "Broad-gauge railway electrification across India",
        pct: 95,
        image: "/images/cat-development.jpg",
        href: "/promises",
      },
      {
        title: "National Literacy",
        desc: `Census ${litLatest.label} Age 7+ national literacy rate (${litLatest.value}%)`,
        pct: Math.round(Number(litLatest.value)),
        image: "/images/cat-democracy.jpg",
        href: "/history#literacy-education",
      },
    ];
  }, []);

  const platformUpdates = useMemo(() => {
    if (Array.isArray(payload.updates) && payload.updates.length > 0) {
      return payload.updates.slice(0, 4).map((item, idx) => ({
        id: item._id || item.id || `db-upd-${idx}`,
        title: item.title || item.indicatorName || "Updated Civic Indicator",
        meta: `${formatShortDate(item.updatedAt || item.verifiedAt)} • ${item.sourceName || "CIVIQ Verified DB"}`,
        href: "/history",
        icon: FileTextIcon,
      }));
    }

    const items = [];
    const aqi = payload.aqiOverview;
    if (aqi && Number(aqi.totalStations) > 0) {
      items.push({
        id: "live-aqi",
        title: `CPCB Air Quality Monitor: ${aqi.totalStations} stations across ${aqi.totalStates} States/UTs`,
        meta: `${aqi.totalCities || 0} cities reporting • AQI Monitor`,
        href: "/aqi",
        icon: WindIcon,
      });
    }

    const rp = payload.rulingParty;
    const totalMinisters = rp?.summary?.totalMinisters ?? rp?.ministers?.length;
    if (totalMinisters) {
      items.push({
        id: "live-ruling",
        title: `Union Council of Ministers: ${totalMinisters} ministers profiled`,
        meta: `As on ${rp?.summary?.asOnDate || "30.11.2026"} • Current Ruling Party`,
        href: "/ruling-pm",
        icon: BookOpenIcon,
      });
    }

    if (payload.sectors.length > 0) {
      items.push({
        id: "live-sectors",
        title: `Economy Sector Registry: ${payload.sectors.length} Indian industry sectors indexed`,
        meta: "MoSPI / NIC Classification • Economy & History",
        href: "/history#economic-history",
        icon: TrendUpIcon,
      });
    }

    const fallbackModules = [
      {
        id: "mod-aqi",
        title: "Live AQI Monitor: Track city & state air quality across India",
        meta: "CPCB & CAMS Live Feeds • /aqi",
        href: "/aqi",
        icon: WindIcon,
      },
      {
        id: "mod-leaders",
        title: "2024 Lok Sabha MPs (543) & State MLAs (4,078) Directory",
        meta: "MyNeta & MPLADS Funds • /politics",
        href: "/politics",
        icon: UsersIcon,
      },
      {
        id: "mod-ruling",
        title: "Current Ruling Party: Council of Ministers & Parliament Seats",
        meta: "Union Executive Profile • /ruling-pm",
        href: "/ruling-pm",
        icon: FileTextIcon,
      },
      {
        id: "mod-constitution",
        title: "Interactive Constitution of India Reader & Post-1947 History",
        meta: "Articles, Rights & Timeline • /constitution-book",
        href: "/constitution-book",
        icon: BookOpenIcon,
      },
    ];

    for (const mod of fallbackModules) {
      if (items.length >= 4) break;
      if (!items.some((existing) => existing.href === mod.href)) {
        items.push(mod);
      }
    }

    return items.slice(0, 4);
  }, [payload]);

  return (
    <div className="civiq-dash-page">
      <div className="civiq-container">
        {loading ? (
          <LoadingState
            title="Loading National Civic Intelligence Dashboard..."
            message="Fetching live CIVIQ backend feeds and verified national benchmarks."
          />
        ) : error ? (
          <ErrorState
            title="Could not load National Civic Intelligence Dashboard"
            message={error.message}
            details={error.details}
            status={error.status}
            onRetry={() => setReloadTick((t) => t + 1)}
          />
        ) : (
          <div className="civiq-dash-stack">
            {/* 1. Open Editorial Welcome Hero */}
            <section className="civiq-dash-hero" aria-label="Dashboard overview hero">
              <div className="civiq-dash-hero-copy">
                <div className="civiq-dash-greeting">
                  <span style={{ width: 16, height: 2.5, background: "var(--civiq-red)", borderRadius: 99 }} />
                  <span>{t("Welcome back")}{firstName ? `, ${firstName}` : ""}</span>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--civiq-gold)" }} />
                </div>
                <h1 className="civiq-dash-title">{t("National Civic Intelligence Dashboard")}</h1>
                <p className="civiq-dash-subtitle">
                  {t("Explore India's development, governance, economy and public life through verified data.")}
                </p>
              </div>
              <div className="civiq-dash-hero-art" aria-hidden="true">
                <img
                  src="/images/civiq-parliament-hero.jpg"
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
                />
              </div>
            </section>

            {/* 2. Four National Snapshot Cards */}
            <section className="civiq-dash-kpi-grid" aria-label="National snapshot indicators">
              {kpiCards.map((card) => {
                const Icon = card.icon;
                return (
                  <article key={card.key} className="civiq-dash-kpi-card" data-testid={`kpi-card-${card.key}`}>
                    <div className="civiq-dash-kpi-head">
                      <span className={`civiq-dash-kpi-icon ${card.tone}`} aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <span className="civiq-dash-kpi-label">{card.label}</span>
                    </div>

                    <div>
                      <div className="civiq-dash-kpi-value">{card.value}</div>
                      <div className="civiq-dash-kpi-period">{card.period}</div>
                    </div>

                    <div className={`civiq-dash-kpi-delta ${card.deltaTone}`}>
                      <span>{card.deltaText}</span>
                    </div>
                  </article>
                );
              })}
            </section>

            {/* 3. Two Analytics Panels Side by Side */}
            <section className="civiq-dash-analytics-grid" aria-label="Economic analytics panels">
              {/* Left: India's GDP Trend */}
              <article className="civiq-dash-panel" data-testid="gdp-trend-panel">
                <div className="civiq-dash-panel-header">
                  <div className="civiq-dash-panel-title-wrap">
                    <span className="civiq-dash-panel-marker" aria-hidden="true" />
                    <h2 className="civiq-dash-panel-title">{t("India's GDP Trend (Nominal)")}</h2>
                  </div>

                  <select
                    aria-label="Select GDP trend timeframe"
                    value={gdpRange}
                    onChange={(e) => setGdpRange(e.target.value)}
                    className="civiq-dash-select"
                  >
                    <option value="last5">Last 5 Benchmarks</option>
                    <option value="post1991">Post-1991 Reforms</option>
                    <option value="all">All Available Data</option>
                  </select>
                </div>

                <div>
                  <strong className="civiq-dash-headline-figure">{gdpTrendModel.headline}</strong>
                  <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--civiq-text-muted)", marginTop: "0.18rem" }}>
                    {gdpTrendModel.subtext}
                  </div>
                </div>

                <AreaLineChart
                  data={gdpTrendModel.data}
                  xKey="label"
                  yKey="value"
                  color="#D7141E"
                  unit={gdpTrendModel.unit}
                  height={225}
                />
              </article>

              {/* Right: Sector-wise GDP Contribution */}
              <article className="civiq-dash-panel" data-testid="sector-donut-panel">
                <div className="civiq-dash-panel-header">
                  <div className="civiq-dash-panel-title-wrap">
                    <span className="civiq-dash-panel-marker" aria-hidden="true" />
                    <h2 className="civiq-dash-panel-title">{t("Sector-wise GDP Contribution")}</h2>
                  </div>
                </div>

                <SectorDonutVisual
                  segments={sectorModel.segments}
                  centerHeadline={sectorModel.centerHeadline}
                  centerSub={sectorModel.centerSub}
                />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginTop: "auto" }}>
                  <span style={{ fontSize: "0.73rem", color: "var(--civiq-text-muted)" }}>
                    {sectorModel.sourceLabel}
                  </span>
                  <Link href="/history#economic-history" className="civiq-dash-link">
                    <span>{t("View Full Breakdown")}</span>
                    <ArrowRightIcon size={13} />
                  </Link>
                </div>
              </article>
            </section>

            {/* 4. Three Lower Information Panels */}
            <section className="civiq-dash-lower-grid" aria-label="Goals, updates, and quick access">
              {/* Panel A: National Development Goals */}
              <article className="civiq-dash-panel" data-testid="goals-panel">
                <div className="civiq-dash-panel-header">
                  <div className="civiq-dash-panel-title-wrap">
                    <span className="civiq-dash-panel-marker" aria-hidden="true" />
                    <h2 className="civiq-dash-panel-title">{t("National Development Goals")}</h2>
                  </div>
                  <Link href="/promises" className="civiq-dash-link">
                    <span>{t("View All")}</span>
                    <ArrowRightIcon size={13} />
                  </Link>
                </div>

                <div className="civiq-dash-goal-list">
                  {goalItems.map((goal) => (
                    <Link key={goal.title} href={goal.href} className="civiq-dash-goal-item">
                      <div className="civiq-dash-goal-thumb">
                        <img
                          src={goal.image}
                          alt={goal.title}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <div className="civiq-dash-goal-top">
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--civiq-charcoal)", lineHeight: 1.25 }}>
                              {goal.title}
                            </div>
                            <div style={{ fontSize: "0.73rem", color: "var(--civiq-text-muted)", lineHeight: 1.35, marginTop: "0.12rem" }}>
                              {goal.desc}
                            </div>
                          </div>

                          <div style={{ textAlign: "right", flexShrink: 0 }}>
                            <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.96rem", fontWeight: 800, color: "var(--civiq-red)", lineHeight: 1.1 }}>
                              {goal.pct}%
                            </div>
                            <div style={{ fontSize: "0.66rem", fontWeight: 600, color: "var(--civiq-text-muted)" }}>
                              Progress
                            </div>
                          </div>
                        </div>

                        <div className="civiq-dash-progress-track" aria-hidden="true">
                          <div className="civiq-dash-progress-fill" style={{ width: `${goal.pct}%` }} />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </article>

              {/* Panel B: Platform & Civic Highlights */}
              <article className="civiq-dash-panel" data-testid="updates-panel">
                <div className="civiq-dash-panel-header">
                  <div className="civiq-dash-panel-title-wrap">
                    <span className="civiq-dash-panel-marker" aria-hidden="true" />
                    <h2 className="civiq-dash-panel-title">{t("Civic Highlights")}</h2>
                  </div>
                  <Link href="/politics" className="civiq-dash-link">
                    <span>{t("View All")}</span>
                    <ArrowRightIcon size={13} />
                  </Link>
                </div>

                <div className="civiq-dash-update-list">
                  {platformUpdates.map((upd) => {
                    const Icon = upd.icon;
                    return (
                      <Link key={upd.id} href={upd.href} className="civiq-dash-update-item">
                        <span className="civiq-dash-update-icon" aria-hidden="true">
                          <Icon size={15} />
                        </span>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-charcoal)", lineHeight: 1.35 }}>
                            {upd.title}
                          </div>
                          <div style={{ fontSize: "0.72rem", color: "var(--civiq-text-muted)", marginTop: "0.14rem" }}>
                            {upd.meta}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </article>

              {/* Panel C: Quick Access */}
              <article className="civiq-dash-panel" data-testid="quick-access-panel">
                <div className="civiq-dash-panel-header">
                  <div className="civiq-dash-panel-title-wrap">
                    <span className="civiq-dash-panel-marker" aria-hidden="true" />
                    <h2 className="civiq-dash-panel-title">{t("Quick Access")}</h2>
                  </div>
                </div>

                <div className="civiq-dash-quick-list">
                  <Link href="/map" className="civiq-dash-quick-item">
                    <span className="civiq-dash-quick-left">
                      <span className="civiq-dash-quick-icon" aria-hidden="true">
                        <MapPinIcon size={16} />
                      </span>
                      <span>{t("Explore India Map")}</span>
                    </span>
                    <ArrowRightIcon size={15} />
                  </Link>

                  <Link href="/comparison" className="civiq-dash-quick-item">
                    <span className="civiq-dash-quick-left">
                      <span className="civiq-dash-quick-icon" aria-hidden="true">
                        <GlobeIcon size={16} />
                      </span>
                      <span>{t("Compare Political Parties")}</span>
                    </span>
                    <ArrowRightIcon size={15} />
                  </Link>

                  <Link href="/aqi" className="civiq-dash-quick-item">
                    <span className="civiq-dash-quick-left">
                      <span className="civiq-dash-quick-icon" aria-hidden="true">
                        <WindIcon size={16} />
                      </span>
                      <span>{t("Monitor Live AQI")}</span>
                    </span>
                    <ArrowRightIcon size={15} />
                  </Link>

                  <Link href="/assistant" className="civiq-dash-quick-item">
                    <span className="civiq-dash-quick-left">
                      <span className="civiq-dash-quick-icon" aria-hidden="true">
                        <SparklesIcon size={16} />
                      </span>
                      <span>{t("Ask Civic Sense")}</span>
                    </span>
                    <ArrowRightIcon size={15} />
                  </Link>
                </div>
              </article>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
