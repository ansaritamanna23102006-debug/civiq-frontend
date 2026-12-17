"use client";

import React from "react";

export const DEFAULT_WELCOME_SUGGESTIONS = [
  "Explain the Indian Constitution.",
  "How does Parliament work?",
  "How is India's economy performing?",
  "What are India's national rankings?",
  "How can I evaluate my elected representative?",
];

export default function CivicSenseSuggestions({
  suggestions = DEFAULT_WELCOME_SUGGESTIONS,
  onSelect,
  disabled = false,
}) {
  return (
    <div className="cs-suggestions-group" aria-label="Suggested questions">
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
