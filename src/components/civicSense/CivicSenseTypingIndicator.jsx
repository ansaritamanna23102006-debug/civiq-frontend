"use client";

import React from "react";
import { CivicSenseIcon } from "./CivicSenseIcon";

export default function CivicSenseTypingIndicator() {
  return (
    <div className="cs-msg-row cs-msg-row-bot" role="status" aria-live="polite">
      <div className="cs-avatar-badge">
        <CivicSenseIcon size={28} variant="badge" />
      </div>
      <div className="cs-typing-bubble">
        <span className="cs-typing-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="cs-sr-only">Civic Sense is preparing a response</span>
      </div>
    </div>
  );
}
