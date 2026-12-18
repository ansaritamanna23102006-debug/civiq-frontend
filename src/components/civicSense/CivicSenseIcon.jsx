"use client";

import React from "react";

// The mark is a stamp: "?!" — the raised eyebrow the name implies.
export function CivicSenseIcon({ size = 36, className = "" }) {
  return (
    <span
      className={`cs-stamp ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.5 }}
      aria-hidden="true"
    >
      ?!
    </span>
  );
}

export function PaperPlaneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
