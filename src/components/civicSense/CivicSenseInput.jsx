"use client";

import React, { useRef } from "react";
import { PaperPlaneIcon } from "./CivicSenseIcon";

export default function CivicSenseInput({
  value,
  onChange,
  onSend,
  disabled = false,
  isLoading = false,
}) {
  const inputRef = useRef(null);
  const canSend = Boolean(value.trim()) && !disabled && !isLoading;

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSend) {
        onSend();
      }
    }
  };

  return (
    <div className="cs-input-area">
      <div className="cs-input-pill">
        <textarea
          ref={inputRef}
          className="cs-textarea"
          rows={1}
          maxLength={1200}
          placeholder="Ask Civic Sense anything about India..."
          aria-label="Ask Civic Sense anything about India"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
        />
        <button
          type="button"
          className="cs-send-circle"
          aria-label="Send message"
          disabled={!canSend}
          onClick={onSend}
        >
          <PaperPlaneIcon />
        </button>
      </div>
      <div className="cs-input-tagline">
        Understand India. Question Better. Decide Smarter.
      </div>
    </div>
  );
}
