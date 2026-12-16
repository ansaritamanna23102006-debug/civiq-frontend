"use client";

import React from "react";
import { EXTRA_UT_PATHS, STATES_DATA } from "@/data/statesData";

export default function IndiaSvgMap({
  selectedId,
  hoveredId,
  onSelect,
  onHover,
  getFill,
  isDarkFill,
  isDimmed = () => false,
  maxHeight = 580,
}) {
  return (
    <svg
      viewBox="-10 -10 632 716"
      style={{ width: "100%", height: "auto", maxHeight, display: "block" }}
      role="img"
      aria-label="Interactive Map of India"
    >
      {/* Subtle compass watermark in open Arabian Sea */}
      <circle cx="54" cy="518" r="32" fill="none" stroke="#E8DED2" strokeDasharray="3 3" />
      <text
        x="54"
        y="522"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        letterSpacing="0.08em"
        fill="#71685F"
      >
        INDIA
      </text>

      {/* Island & coastal Union Territory silhouettes */}
      {EXTRA_UT_PATHS.map((ut) => (
        <path
          key={ut.id}
          d={ut.path}
          fill="#EFE7DA"
          stroke="#FFF9F1"
          strokeWidth="1.05"
          strokeLinejoin="round"
        >
          <title>{`${ut.name} (Union Territory)`}</title>
        </path>
      ))}

      {STATES_DATA.map((st) => {
        const isSelected = st.id === selectedId;
        const isHovered = st.id === hoveredId;
        const fill = getFill(st, { isSelected, isHovered });
        const darkText = !(isDarkFill ? isDarkFill(fill, st, { isSelected }) : isSelected);

        return (
          <g
            key={st.id}
            style={{
              cursor: "pointer",
              opacity: isDimmed(st) ? 0.25 : isHovered && !isSelected ? 0.9 : 1,
              transition: "opacity 0.2s ease",
            }}
            onClick={() => onSelect(st.id)}
            onMouseEnter={() => onHover?.(st.id)}
            onMouseLeave={() => onHover?.(null)}
          >
            <title>{`${st.name}${st.party ? ` (${st.party})` : ""}`}</title>
            <path
              d={st.path}
              fill={fill}
              stroke={isSelected ? "#171717" : "#FFF9F1"}
              strokeWidth={isSelected ? "2.1" : isHovered ? "1.6" : "0.95"}
              strokeLinejoin="round"
              style={{ transition: "fill 0.2s ease, stroke-width 0.15s ease" }}
            />
            {st.r >= 8 && (
              <text
                x={st.x}
                y={st.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={st.r <= 10 ? "8" : "9.5"}
                fontWeight="800"
                fill={darkText ? "#171717" : "#FFFFFF"}
                pointerEvents="none"
              >
                {st.id}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
