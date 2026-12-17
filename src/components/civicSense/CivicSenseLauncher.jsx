"use client";

import React from "react";
import { CivicSenseIcon } from "./CivicSenseIcon";

export default function CivicSenseLauncher({ isOpen, onToggle }) {
  return (
    <div className={`cs-launcher-row ${isOpen ? "is-open" : ""}`}>
      {!isOpen && (
        <span className="cs-launcher-label" aria-hidden="true">
          Ask Civic Sense
        </span>
      )}
      <button
        type="button"
        className="cs-launcher-circle"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Civic Sense chatbot" : "Ask Civic Sense"}
        onClick={onToggle}
      >
        {isOpen ? (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <CivicSenseIcon size={36} variant="transparent" />
        )}
      </button>
    </div>
  );
}
