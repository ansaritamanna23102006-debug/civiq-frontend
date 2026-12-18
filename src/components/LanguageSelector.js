"use client";

import React from "react";
import { GlobeIcon } from "./Icons";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSelector({ compact = false, id = "civiq-lang-select" }) {
  const { lang, setLanguage, languages } = useLanguage();

  return (
    <label
      htmlFor={id}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.35rem",
        padding: compact ? "0.26rem 0.55rem" : "0.32rem 0.65rem",
        borderRadius: "999px",
        border: "1px solid var(--civiq-border)",
        background: "var(--civiq-ivory)",
        color: "var(--civiq-charcoal)",
        fontSize: "0.78rem",
        fontWeight: 600,
        cursor: "pointer",
      }}
      title="Select CIVIQ platform language"
    >
      <span style={{ color: "var(--civiq-gold)", display: "inline-flex", flexShrink: 0 }} aria-hidden="true">
        <GlobeIcon size={14} />
      </span>
      <select
        id={id}
        aria-label="Website language"
        value={lang}
        onChange={(e) => setLanguage(e.target.value)}
        style={{
          border: "none",
          background: "transparent",
          color: "var(--civiq-charcoal)",
          fontSize: "0.78rem",
          fontWeight: 600,
          outline: "none",
          cursor: "pointer",
          paddingRight: "0.15rem",
        }}
      >
        {languages.map((item) => (
          <option key={item.code} value={item.code}>
            {compact ? item.nativeLabel : `${item.nativeLabel} (${item.label})`}
          </option>
        ))}
      </select>
    </label>
  );
}
