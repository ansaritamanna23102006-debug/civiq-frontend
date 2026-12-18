"use client";

import React from "react";

export const DEFAULT_WELCOME_SUGGESTIONS = [
  "Is the voting age in India really 21?",
  "What does my MP actually do with ₹5 crore a year?",
  "Explain the Constitution like I skipped civics class.",
  "Is the economy doing as well as the speeches say?",
  "How do I check my MP's declared criminal cases?",
];

export default function CivicSenseSuggestions({
  suggestions = DEFAULT_WELCOME_SUGGESTIONS,
  onSelect,
  disabled = false,
}) {
  return (
    <div className="cs-suggestions-group" aria-label="Suggested questions">
      <p className="cs-suggestions-title">Or start with one of these</p>
      {suggestions.map((question) => (
        <button
          key={question}
          type="button"
          className="cs-suggestion-pill"
          disabled={disabled}
          onClick={() => onSelect(question)}
        >
          {question}
        </button>
      ))}
    </div>
  );
}
