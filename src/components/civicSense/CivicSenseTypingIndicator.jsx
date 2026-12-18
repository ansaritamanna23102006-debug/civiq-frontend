"use client";

import React from "react";

export default function CivicSenseTypingIndicator() {
  return (
    <div className="cs-msg-row cs-msg-row-bot" role="status" aria-live="polite">
      <div className="cs-typing-bubble">
        <span>Checking the record</span>
        <span className="cs-typing-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </div>
    </div>
  );
}
