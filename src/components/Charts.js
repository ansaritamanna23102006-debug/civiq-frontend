"use client";

import React, { useState } from "react";

export function AreaLineChart({
  data = [],
  xKey = "label",
  yKey = "value",
  secondaryKey = null,
  primaryLabel = "Primary",
  secondaryLabel = "Secondary",
  color = "#A80F19",
  secondaryColor = "#D69A24",
  unit = "",
  height = 240,
}) {
  const [hoverIdx, setHoverIdx] = useState(null);

  if (!data.length) return null;

  const width = 560;
  const pad = { top: 22, right: 20, bottom: 34, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const values = data.flatMap((d) =>
    secondaryKey && d[secondaryKey] !== undefined ? [d[yKey], d[secondaryKey]] : [d[yKey]]
  );
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const minVal = rawMin > 0 ? Math.floor(rawMin * 0.82) : Math.floor(rawMin * 1.1);
  const maxVal = Math.ceil(rawMax * 1.1) || 10;
  const range = maxVal - minVal || 1;

  const getX = (i) => (data.length === 1 ? pad.left + plotW / 2 : pad.left + (i / (data.length - 1)) * plotW);
  const getY = (v) => pad.top + plotH - ((v - minVal) / range) * plotH;

  const points = data.map((d, i) => ({ x: getX(i), y: getY(d[yKey]), raw: d }));
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} Z`;

  const secPoints = secondaryKey
    ? data.map((d, i) => ({ x: getX(i), y: getY(d[secondaryKey]), raw: d }))
    : [];
  const secLinePath = secPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const val = minVal + (1 - t) * range;
    return { y: pad.top + t * plotH, val: Number.isInteger(val) ? val : val.toFixed(1) };
  });

  const activePoint = hoverIdx !== null ? points[hoverIdx] : null;

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "auto", overflow: "visible" }}>
        <defs>
          <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {ticks.map((t, idx) => (
          <g key={idx}>
            <line x1={pad.left} y1={t.y} x2={width - pad.right} y2={t.y} stroke="#ECE6DD" strokeDasharray="3 3" />
            <text x={pad.left - 8} y={t.y + 4} textAnchor="end" fontSize="11" fill="#686868">
              {t.val}
            </text>
          </g>
        ))}

        <path d={areaPath} fill={`url(#grad-${color.replace("#", "")})`} />
        <path d={linePath} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {secLinePath && (
          <path d={secLinePath} fill="none" stroke={secondaryColor} strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" />
        )}

        {activePoint && (
          <line
            x1={activePoint.x}
            y1={pad.top}
            x2={activePoint.x}
            y2={pad.top + plotH}
            stroke="#171717"
            strokeOpacity="0.22"
            strokeDasharray="3 3"
          />
        )}

        {points.map((p, i) => (
          <g key={i}>
            <text
              x={p.x}
              y={height - 8}
              textAnchor="middle"
              fontSize="11"
              fontWeight={hoverIdx === i ? "700" : "500"}
              fill={hoverIdx === i ? "#171717" : "#71685F"}
            >
              {p.raw[xKey]}
            </text>
            <circle
              cx={p.x}
              cy={p.y}
              r={hoverIdx === i ? 6 : 4}
              fill="#FFFFFF"
              stroke={color}
              strokeWidth="2.5"
              style={{ transition: "r 0.15s ease" }}
            />
            {secPoints[i] && (
              <circle
                cx={secPoints[i].x}
                cy={secPoints[i].y}
                r={hoverIdx === i ? 5.5 : 3.5}
                fill="#FFFFFF"
                stroke={secondaryColor}
                strokeWidth="2"
              />
            )}
            <rect
              x={p.x - plotW / Math.max(data.length * 2, 4)}
              y={pad.top}
              width={plotW / Math.max(data.length, 2)}
              height={plotH + 22}
              fill="transparent"
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
            />
          </g>
        ))}
      </svg>

      {activePoint && (
        <div
          style={{
            position: "absolute",
            top: 8,
            right: 12,
            background: "#171717",
            color: "#FFFFFF",
            padding: "0.45rem 0.75rem",
            borderRadius: "8px",
            fontSize: "0.78rem",
            boxShadow: "0 6px 18px rgba(23,23,23,0.22)",
            pointerEvents: "none",
          }}
        >
          <div style={{ fontWeight: 700, color: "#D69A24" }}>{activePoint.raw[xKey]}</div>
          <div>
            {primaryLabel}: <strong>{activePoint.raw[yKey]}{unit}</strong>
          </div>
          {secondaryKey && activePoint.raw[secondaryKey] !== undefined && (
            <div>
              {secondaryLabel}: <strong>{activePoint.raw[secondaryKey]}{unit}</strong>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function VerticalBarChart({
  data = [],
  xKey = "label",
  yKey = "value",
  secondaryKey = null,
  color = "#A80F19",
  secondaryColor = "#D69A24",
  unit = "",
  height = 240,
}) {
  const [hoverIdx, setHoverIdx] = useState(null);
  if (!data.length) return null;

  const width = 560;
  const pad = { top: 22, right: 16, bottom: 38, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxVal = Math.max(
    ...data.flatMap((d) => (secondaryKey ? [d[yKey], d[secondaryKey]] : [d[yKey]]))
  ) * 1.15 || 10;

  const slotW = plotW / data.length;
  const barW = secondaryKey ? Math.min(22, slotW * 0.34) : Math.min(34, slotW * 0.56);

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    y: pad.top + t * plotH,
    val: Math.round((1 - t) * maxVal),
  }));

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "auto" }}>
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={pad.left} y1={t.y} x2={width - pad.right} y2={t.y} stroke="#ECE6DD" strokeDasharray="3 3" />
            <text x={pad.left - 8} y={t.y + 4} textAnchor="end" fontSize="11" fill="#686868">
              {t.val}
            </text>
          </g>
        ))}

        {data.map((d, i) => {
          const cx = pad.left + i * slotW + slotW / 2;
          const h1 = (d[yKey] / maxVal) * plotH;
          const y1 = pad.top + plotH - h1;
          const h2 = secondaryKey ? (d[secondaryKey] / maxVal) * plotH : 0;
          const y2 = pad.top + plotH - h2;
          const isHover = hoverIdx === i;

          return (
            <g
              key={i}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
            >
              <rect
                x={secondaryKey ? cx - barW - 2 : cx - barW / 2}
                y={y1}
                width={barW}
                height={Math.max(h1, 2)}
                rx="5"
                fill={color}
                opacity={hoverIdx === null || isHover ? 1 : 0.65}
              />
              {secondaryKey && (
                <rect
                  x={cx + 2}
                  y={y2}
                  width={barW}
                  height={Math.max(h2, 2)}
                  rx="5"
                  fill={secondaryColor}
                  opacity={hoverIdx === null || isHover ? 1 : 0.65}
                />
              )}
              <text
                x={cx}
                y={height - 10}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight={isHover ? "700" : "500"}
                fill={isHover ? "#171717" : "#71685F"}
              >
                {d[xKey]}
              </text>
            </g>
          );
        })}
      </svg>

      {hoverIdx !== null && data[hoverIdx] && (
        <div
          style={{
            position: "absolute",
            top: 6,
            right: 12,
            background: "#171717",
            color: "#FFF",
            padding: "0.4rem 0.75rem",
            borderRadius: "8px",
            fontSize: "0.78rem",
            pointerEvents: "none",
          }}
        >
          <span style={{ color: "#D69A24", fontWeight: 700 }}>{data[hoverIdx][xKey]}: </span>
          <strong>{data[hoverIdx][yKey]}{unit}</strong>
          {secondaryKey && (
            <span> / <strong>{data[hoverIdx][secondaryKey]}{unit}</strong></span>
          )}
        </div>
      )}
    </div>
  );
}

export function DonutChart({ segments = [], centerLabel = "", centerValue = "" }) {
  const [activeIdx, setActiveIdx] = useState(null);
  const total = segments.reduce((acc, s) => acc + s.value, 0) || 1;
  const radius = 58;
  const circumference = 2 * Math.PI * radius;

  let cumulative = 0;

  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.5rem" }}>
      <div style={{ position: "relative", width: 156, height: 156, flexShrink: 0 }}>
        <svg viewBox="0 0 156 156" width="156" height="156">
          <circle cx="78" cy="78" r={radius} fill="none" stroke="#F1ECE4" strokeWidth="20" />
          {segments.map((seg, idx) => {
            const pct = seg.value / total;
            const dash = pct * circumference;
            const offset = -cumulative * circumference;
            cumulative += pct;
            return (
              <circle
                key={seg.label}
                cx="78"
                cy="78"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={activeIdx === idx ? 23 : 20}
                strokeDasharray={`${dash} ${circumference}`}
                strokeDashoffset={offset}
                transform="rotate(-90 78 78)"
                style={{ transition: "stroke-width 0.16s ease", cursor: "pointer" }}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
              />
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
            pointerEvents: "none",
          }}
        >
          <strong style={{ fontSize: "1.15rem", color: "var(--civiq-navy)", lineHeight: 1.1 }}>
            {activeIdx !== null ? `${segments[activeIdx].value}%` : centerValue}
          </strong>
          <span style={{ fontSize: "0.7rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>
            {activeIdx !== null ? segments[activeIdx].label : centerLabel}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem", flex: 1, minWidth: 160 }}>
        {segments.map((seg, idx) => (
          <div
            key={seg.label}
            onMouseEnter={() => setActiveIdx(idx)}
            onMouseLeave={() => setActiveIdx(null)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.6rem",
              padding: "0.35rem 0.55rem",
              borderRadius: "6px",
              background: activeIdx === idx ? "var(--civiq-cream)" : "transparent",
              cursor: "pointer",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.86rem", fontWeight: 600 }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: seg.color, flexShrink: 0 }} />
              {seg.label}
            </span>
            <strong style={{ fontSize: "0.86rem", color: "var(--civiq-navy)" }}>{seg.value}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HorizontalProgressList({ items = [], unit = "", maxOverride = null }) {
  const maxVal = maxOverride || Math.max(...items.map((i) => i.value)) || 100;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
      {items.map((item) => (
        <div key={item.label}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.86rem", marginBottom: "0.3rem" }}>
            <span style={{ fontWeight: 600, color: "var(--civiq-navy)" }}>{item.label}</span>
            <strong style={{ color: "var(--civiq-navy)" }}>
              {item.display || `${item.value}${unit}`}
            </strong>
          </div>
          <div style={{ height: 9, borderRadius: 999, background: "#EFE9E0", overflow: "hidden" }}>
            <div
              style={{
                width: `${Math.min(100, (item.value / maxVal) * 100)}%`,
                height: "100%",
                borderRadius: 999,
                background: item.color || "var(--civiq-red)",
                transition: "width 0.35s ease",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
