"use client";

import React from "react";

export function CivicSenseIcon({ size = 36, variant = "badge", className = "" }) {
  const isBadge = variant === "badge";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {isBadge && (
        <>
          <circle cx="24" cy="24" r="23" fill="#A80F19" />
          <circle cx="24" cy="24" r="22" stroke="#D69A24" strokeOpacity="0.45" strokeWidth="1.2" />
        </>
      )}

      {/* Indian Gold Flag & Mast */}
      <line x1="24" y1="7.5" x2="24" y2="14" stroke="#D69A24" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M24.2 8.2L31 10.1L24.2 12V8.2Z" fill="#D69A24" />

      {/* Central Dome */}
      <path d="M16.5 21.5C16.5 16.8 19.8 13.8 24 13.8C28.2 13.8 31.5 16.8 31.5 21.5H16.5Z" fill="#FFFFFF" />
      <rect x="12" y="21.2" width="24" height="2.4" rx="1" fill="#FFFFFF" />

      {/* Colonnade Pillars */}
      <rect x="14" y="24.2" width="2.5" height="9.2" rx="0.8" fill="#FFFFFF" />
      <rect x="18.7" y="24.2" width="2.5" height="9.2" rx="0.8" fill="#FFFFFF" />
      <rect x="22.8" y="24.2" width="2.5" height="9.2" rx="0.8" fill="#FFFFFF" />
      <rect x="26.9" y="24.2" width="2.5" height="9.2" rx="0.8" fill="#FFFFFF" />
      <rect x="31.5" y="24.2" width="2.5" height="9.2" rx="0.8" fill="#FFFFFF" />

      {/* Indian Gold Plinth & Steps */}
      <path d="M10.5 34.4C14.8 35.8 33.2 35.8 37.5 34.4L36.2 36.8C31.8 38.2 16.2 38.2 11.8 36.8L10.5 34.4Z" fill="#D69A24" />
    </svg>
  );
}

export function GoldDoubleCheckIcon() {
  return (
    <svg
      width="15"
      height="11"
      viewBox="0 0 18 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Sent"
    >
      <path
        d="M1.5 6.4L4.7 9.5L11.2 2.2"
        stroke="#D69A24"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.4 6.6L9.4 9.5L16.3 2.2"
        stroke="#D69A24"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PaperPlaneIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M21.5 2.5L10.2 13.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.5 2.5L14.6 21.5L10.2 13.8L2.5 9.4L21.5 2.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
