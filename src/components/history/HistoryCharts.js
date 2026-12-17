"use client";

import React, { useMemo, useState } from "react";
import { SourceReferenceSection } from "./HistoryShared";

const W = 680;
const H = 290;
const PAD = { top: 24, right: 24, bottom: 42, left: 56 };
const INNER_W = W - PAD.left - PAD.right;
const INNER_H = H - PAD.top - PAD.bottom;

function formatVal(val, unit) {
  if (val === null || val === undefined || Number.isNaN(val)) return "Data unavailable";
  if (unit === "USD" || unit === "USD Bn") return `${val.toLocaleString("en-IN")} ${unit}`;
  if (unit === "%") return `${val}%`;
  return `${val} ${unit || ""}`.trim();
}

export default function InteractiveHistoryChart({ chart }) {
  const [hiddenSeries, setHiddenSeries] = useState(() => new Set());
  const [activeIndex, setActiveIndex] = useState(null);

  const labels = useMemo(() => {
    const first = chart.series?.[0]?.data || [];
    return first.map((d) => d.label);
  }, [chart.series]);

  const activeSeries = useMemo(
    () => (chart.series || []).filter((s) => !hiddenSeries.has(s.name)),
    [chart.series, hiddenSeries]
  );

  const { minVal, maxVal, ticks } = useMemo(() => {
    const vals = activeSeries
      .flatMap((s) => s.data.map((d) => d.value))
      .filter((v) => typeof v === "number" && Number.isFinite(v));

    if (vals.length === 0) return { minVal: 0, maxVal: 100, ticks: [0, 25, 50, 75, 100] };

    let min = Math.min(...vals);
    let max = Math.max(...vals);
    if (chart.kind === "grouped-bar" || min > 0) min = Math.min(0, min);
    if (min === max) {
      max = min + 10;
    }
    const padSpan = (max - min) * 0.12;
    const adjMin = min < 0 ? Math.floor(min - padSpan) : Math.max(0, Math.floor(min));
    const adjMax = Math.ceil(max + padSpan);
    const step = (adjMax - adjMin) / 4;
    const gridTicks = [0, 1, 2, 3, 4].map((i) => Math.round((adjMin + step * i) * 10) / 10);
    return { minVal: adjMin, maxVal: adjMax, ticks: gridTicks };
  }, [activeSeries, chart.kind]);

  const xFor = (idx) => {
    if (labels.length <= 1) return PAD.left + INNER_W / 2;
    if (chart.kind === "grouped-bar") {
      const slot = INNER_W / labels.length;
      return PAD.left + slot * idx + slot / 2;
    }
    return PAD.left + (INNER_W * idx) / (labels.length - 1);
  };

  const yFor = (val) => {
    const span = maxVal - minVal || 1;
    return PAD.top + INNER_H - ((val - minVal) / span) * INNER_H;
  };

  const toggleSeries = (name) => {
    setHiddenSeries((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else if (next.size < chart.series.length - 1) next.add(name);
      return next;
    });
  };

  const focusedIdx = activeIndex !== null ? activeIndex : labels.length - 1;
  const zeroY = yFor(Math.max(minVal, Math.min(maxVal, 0)));

  return (
    <div className="hist-chart-card">
      <div className="hist-chart-head">
        <div>
          <h3 className="civiq-h3">{chart.title}</h3>
          <p className="hist-chart-desc">{chart.description}</p>
        </div>
        <span className="hist-chart-unit">Unit: {chart.yUnit}</span>
      </div>

      {/* Series Toggle Legend */}
      {chart.series.length > 1 && (
        <div className="hist-chart-legend" role="group" aria-label="Toggle data series">
          {chart.series.map((s) => {
            const hidden = hiddenSeries.has(s.name);
            return (
              <button
                key={s.name}
                type="button"
                onClick={() => toggleSeries(s.name)}
                aria-pressed={!hidden}
                className={`hist-legend-btn ${hidden ? "is-muted" : ""}`}
              >
                <span className="hist-legend-dot" style={{ background: s.color }} />
                <span>{s.name}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Interactive Tooltip Readout Bar */}
      <div className="hist-chart-readout" aria-live="polite">
        <span className="hist-readout-year">{labels[focusedIdx] || ""}</span>
        <div className="hist-readout-vals">
          {activeSeries.map((s) => {
            const pt = s.data[focusedIdx];
            return (
              <span key={s.name} className="hist-readout-item">
                <i style={{ background: s.color }} />
                <span>{s.name}:</span>
                <strong>{formatVal(pt?.value, chart.yUnit)}</strong>
              </span>
            );
          })}
        </div>
      </div>

      {/* Responsive SVG Canvas */}
      <div className="hist-svg-wrap">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="hist-svg"
          role="img"
          aria-label={`${chart.title}. X-axis: ${chart.xLabel}. Y-axis: ${chart.yUnit}.`}
        >
          {/* Horizontal gridlines + Y labels */}
          {ticks.map((t) => {
            const y = yFor(t);
            return (
              <g key={t}>
                <line
                  x1={PAD.left}
                  y1={y}
                  x2={W - PAD.right}
                  y2={y}
                  stroke={t === 0 ? "#8E8478" : "#EFE6D9"}
                  strokeDasharray={t === 0 ? undefined : "3 3"}
                  strokeWidth="1"
                />
                <text x={PAD.left - 8} y={y + 4} textAnchor="end" fontSize="10.5" fill="#71685F">
                  {t}
                </text>
              </g>
            );
          })}

          {/* Grouped Bar Chart Rendering */}
          {chart.kind === "grouped-bar" &&
            labels.map((lbl, idx) => {
              const slotW = INNER_W / labels.length;
              const groupW = Math.min(54, slotW * 0.72);
              const barW = Math.max(6, groupW / Math.max(1, activeSeries.length) - 2);
              const startX = xFor(idx) - groupW / 2;

              return (
                <g key={lbl}>
                  {activeSeries.map((s, sIdx) => {
                    const val = s.data[idx]?.value;
                    if (val === null || val === undefined) return null;
                    const yTop = val >= 0 ? yFor(val) : zeroY;
                    const barH = Math.max(2, Math.abs(yFor(val) - zeroY));
                    const x = startX + sIdx * (barW + 2);
                    return (
                      <rect
                        key={s.name}
                        x={x}
                        y={yTop}
                        width={barW}
                        height={barH}
                        rx="2.5"
                        fill={s.color}
                        opacity={activeIndex === null || activeIndex === idx ? 0.92 : 0.45}
                      />
                    );
                  })}
                </g>
              );
            })}

          {/* Line & Area Chart Rendering */}
          {chart.kind !== "grouped-bar" &&
            activeSeries.map((s) => {
              const segments = [];
              let current = [];
              s.data.forEach((pt, idx) => {
                if (pt.value === null || pt.value === undefined) {
                  if (current.length > 0) {
                    segments.push(current);
                    current = [];
                  }
                } else {
                  current.push({ x: xFor(idx), y: yFor(pt.value), idx, val: pt.value });
                }
              });
              if (current.length > 0) segments.push(current);

              return (
                <g key={s.name}>
                  {chart.kind === "area" &&
                    segments.map((seg, segIdx) => {
                      if (seg.length < 2) return null;
                      const dLine = seg.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
                      const dArea = `${dLine} L ${seg[seg.length - 1].x} ${zeroY} L ${seg[0].x} ${zeroY} Z`;
                      return <path key={segIdx} d={dArea} fill={s.color} fillOpacity="0.14" />;
                    })}

                  {segments.map((seg, segIdx) => {
                    if (seg.length < 2) return null;
                    const d = seg.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
                    return <path key={segIdx} d={d} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />;
                  })}

                  {segments.flat().map((p) => (
                    <circle
                      key={p.idx}
                      cx={p.x}
                      cy={p.y}
                      r={focusedIdx === p.idx ? 5.5 : 3.8}
                      fill={focusedIdx === p.idx ? "#FFFFFF" : s.color}
                      stroke={s.color}
                      strokeWidth="2.2"
                    />
                  ))}
                </g>
              );
            })}

          {/* Vertical Hover Indicator + Accessible Interactive Hit Zones */}
          {labels.map((lbl, idx) => {
            const x = xFor(idx);
            const bandW = INNER_W / Math.max(1, labels.length);
            return (
              <g key={`hit-${lbl}`}>
                {focusedIdx === idx && (
                  <line
                    x1={x}
                    y1={PAD.top}
                    x2={x}
                    y2={H - PAD.bottom}
                    stroke="#D69A24"
                    strokeDasharray="2 3"
                    strokeWidth="1.2"
                  />
                )}
                <text x={x} y={H - 18} textAnchor="middle" fontSize="10.5" fontWeight={focusedIdx === idx ? "700" : "500"} fill={focusedIdx === idx ? "#A80F19" : "#71685F"}>
                  {lbl}
                </text>
                <rect
                  x={x - bandW / 2}
                  y={PAD.top}
                  width={bandW}
                  height={INNER_H + 24}
                  fill="transparent"
                  style={{ cursor: "pointer" }}
                  tabIndex={0}
                  aria-label={`${lbl}: ${activeSeries.map((s) => `${s.name} ${formatVal(s.data[idx]?.value, chart.yUnit)}`).join(", ")}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                />
              </g>
            );
          })}
        </svg>
      </div>

      <p className="hist-chart-method">
        <strong>Methodology:</strong> {chart.methodology}
      </p>

      {chart.sourceId && <SourceReferenceSection sourceIds={[chart.sourceId]} title="Chart Source" />}
    </div>
  );
}
