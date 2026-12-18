"use client";

import React from "react";
import { STATES_DATA } from "@/data/statesData";

export default function IndiaSvgMap({
  states = STATES_DATA,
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
      aria-label="Interactive Map of India covering 28 States and 8 Union Territories"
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

      {states.map((st) => {
        const isSelected = st.id === selectedId;
        const isHovered = st.id === hoveredId;
        const fill = getFill(st, { isSelected, isHovered });
        const darkText = !(isDarkFill ? isDarkFill(fill, st, { isSelected }) : isSelected);
        const isSmallUt = st.r <= 6 && st.jurisdictionType === "UNION_TERRITORY";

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
            <title>
              {`${st.name}${st.party ? ` (${st.party})` : " (UT Administration)"}`}
            </title>
            <path
              d={st.path}
              fill={fill}
              stroke={isSelected ? "#171717" : "#FFF9F1"}
              strokeWidth={isSelected ? "2.1" : isHovered ? "1.6" : "0.95"}
              strokeLinejoin="round"
              style={{ transition: "fill 0.2s ease, stroke-width 0.15s ease" }}
            />
            {isSmallUt && (
              <circle
                cx={st.x}
                cy={st.y}
                r={isSelected ? 7.5 : 6.2}
                fill={isSelected ? "#A80F19" : isHovered ? "#D69A24" : "rgba(168, 15, 25, 0.16)"}
                stroke={isSelected ? "#171717" : "#A80F19"}
                strokeWidth="1.2"
              />
            )}
            {(st.r >= 8 || isSmallUt || st.id === "AN" || st.id === "LD") && (
              <text
                x={st.x + (isSmallUt ? 12 : 0)}
                y={st.y}
                textAnchor={isSmallUt ? "start" : "middle"}
                dominantBaseline="central"
                fontSize={isSmallUt ? "7.5" : st.r <= 10 ? "8" : "9.5"}
                fontWeight="800"
                fill={isSmallUt ? "#171717" : darkText ? "#171717" : "#FFFFFF"}
                pointerEvents="none"
                style={
                  isSmallUt
                    ? { paintOrder: "stroke", stroke: "#FFF9F1", strokeWidth: 2.5 }
                    : undefined
                }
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
