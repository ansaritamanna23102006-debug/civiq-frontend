"use client";

import React from "react";
import CivicSenseWidget from "@/components/civicSense/CivicSenseWidget";
import { PageHeader } from "@/components/UI";

export default function AssistantPage() {
  return (
    <div>
      <PageHeader
        kicker="Civic Sense • AI Civic Intelligence"
        title="Understand India. Question Better. Decide Smarter."
        description="Ask neutral, source-grounded questions about India's Constitution, Parliament, economy, rankings, and elected representatives."
      />

      <div
        className="civiq-container"
        style={{ paddingTop: "2rem", paddingBottom: "4rem", maxWidth: "820px" }}
      >
        <CivicSenseWidget isEmbedded />
      </div>
    </div>
  );
}
