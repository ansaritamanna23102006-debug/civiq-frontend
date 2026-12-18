"use client";

import React, { useEffect, useRef } from "react";
import CivicSenseHeader from "./CivicSenseHeader";
import CivicSenseInput from "./CivicSenseInput";
import CivicSenseMessage from "./CivicSenseMessage";
import CivicSenseSuggestions, {
  DEFAULT_WELCOME_SUGGESTIONS,
} from "./CivicSenseSuggestions";
import CivicSenseTypingIndicator from "./CivicSenseTypingIndicator";

const WELCOME_MESSAGE = {
  id: "cs_welcome",
  role: "assistant",
  isWelcome: true,
  content:
    "So you got a forward.\n\nPaste it here and I'll check it against the public record: affidavits, budgets, the Constitution. If it holds up, I'll say so. If it doesn't, you get the receipts.",
};

export default function CivicSenseChatWindow({
  isOpen,
  isClosing,
  isAvailable,
  messages,
  input,
  onInputChange,
  onSend,
  isLoading,
  errorMsg,
  lastFailedPrompt,
  responseDepth,
  copiedMsgId,
  onToggleDepth,
  onNewConversation,
  onClose,
  onCopy,
  onRegenerate,
  onNavigate,
  isEmbedded = false,
}) {
  const scrollAreaRef = useRef(null);

  useEffect(() => {
    if ((isOpen || isEmbedded) && scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen, isEmbedded]);

  if (!isOpen && !isClosing && !isEmbedded) {
    return null;
  }

  const windowClass = isEmbedded
    ? "cs-window cs-window-embedded"
    : `cs-window ${isClosing ? "cs-window-closing" : "cs-window-open"}`;

  const lastAssistantIdx = messages.map((m) => m.role).lastIndexOf("assistant");

  return (
    <section
      className={windowClass}
      role={isEmbedded ? undefined : "dialog"}
      aria-label="Civic Sense"
      data-testid="civic-sense-drawer"
    >
      <CivicSenseHeader
        isAvailable={isAvailable}
        responseDepth={responseDepth}
        onToggleDepth={onToggleDepth}
        onNewConversation={onNewConversation}
        onClose={isEmbedded ? null : onClose}
      />

      <div className="cs-messages-area" ref={scrollAreaRef}>
        <CivicSenseMessage message={WELCOME_MESSAGE} onNavigate={onNavigate} />

        {messages.length === 0 ? (
          <CivicSenseSuggestions
            suggestions={DEFAULT_WELCOME_SUGGESTIONS}
            disabled={isLoading}
            onSelect={(q) => onSend(q)}
          />
        ) : (
          messages.map((msg, idx) => (
            <CivicSenseMessage
              key={msg.id}
              message={msg}
              isLatestAssistant={idx === lastAssistantIdx}
              isLoading={isLoading}
              isCopied={copiedMsgId === msg.id}
              onCopy={onCopy}
              onRegenerate={onRegenerate}
              onNavigate={onNavigate}
            />
          ))
        )}

        {isLoading && <CivicSenseTypingIndicator />}

        {errorMsg && (
          <div className="cs-error-banner" role="alert">
            <span>{errorMsg}</span>
            {lastFailedPrompt && (
              <button
                type="button"
                className="cs-action-btn"
                onClick={() => onSend(lastFailedPrompt, { skipUserAppend: true })}
              >
                Retry
              </button>
            )}
          </div>
        )}
      </div>

      <CivicSenseInput
        value={input}
        onChange={onInputChange}
        onSend={() => onSend(input)}
        isLoading={isLoading}
      />
    </section>
  );
}
