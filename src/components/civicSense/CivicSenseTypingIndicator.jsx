"use client";

import React from "react";
import { CivicSenseIcon } from "./CivicSenseIcon";

export default function CivicSenseTypingIndicator() {
  return (
    <div className="cs-msg-row cs-msg-row-bot" role="status" aria-live="polite">
      <CivicSenseIcon size={30} className="cs-avatar" />
      <div className="cs-typing-bubble">
        <span className="cs-typing-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="cs-sr-only">Civic Sense is checking the record</span>
      </div>
    </div>
  );
}
