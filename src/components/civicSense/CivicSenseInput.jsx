"use client";

import React from "react";
import { PaperPlaneIcon } from "./CivicSenseIcon";

export default function CivicSenseInput({
  value,
  onChange,
  onSend,
  disabled = false,
  isLoading = false,
}) {
  const canSend = Boolean(value.trim()) && !disabled && !isLoading;

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSend) onSend();
    }
  };

  return (
    <div className="cs-input-area">
      <div className="cs-input-pill">
        <textarea
          className="cs-textarea"
          rows={1}
          maxLength={1200}
          placeholder="Paste the forward, or ask about India…"
          aria-label="Ask Civic Sense"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
        />
        <button
          type="button"
          className="cs-send-circle"
          aria-label="Send"
          disabled={!canSend}
          onClick={onSend}
        >
          <PaperPlaneIcon />
        </button>
      </div>
      <p className="cs-input-tagline">I cite my sources. Your group chat doesn&rsquo;t.</p>
    </div>
  );
}
