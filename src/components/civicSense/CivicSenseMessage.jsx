"use client";

import React from "react";
import Link from "next/link";
import { renderSafeCivicContent } from "./civicSenseContextMap";
import { CivicSenseIcon, GoldDoubleCheckIcon } from "./CivicSenseIcon";

export function formatMessageTime(isoOrDate) {
  if (!isoOrDate) return "";
  try {
    return new Date(isoOrDate).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export default function CivicSenseMessage({
  message,
  isLatestAssistant = false,
  isLoading = false,
  isCopied = false,
  onCopy,
  onRegenerate,
  onNavigate,
}) {
  const isUser = message.role === "user";
  const formattedTime = formatMessageTime(message.createdAt);

  if (isUser) {
    return (
      <div className="cs-msg-row cs-msg-row-user">
        <div className="cs-user-col">
          <div className="cs-bubble-user">{message.content}</div>
          <div className="cs-meta-user">
            {formattedTime && <span>{formattedTime}</span>}
            <GoldDoubleCheckIcon />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cs-msg-row cs-msg-row-bot">
      <div className="cs-avatar-badge">
        <CivicSenseIcon size={28} variant="badge" />
      </div>

      <div className="cs-bot-col">
        <article className="cs-bubble-bot">
          {message.grounding?.usedLocalData && (
            <div className="cs-grounding-tag verified">
              CIVIQ Verified Context
            </div>
          )}
          {message.grounding?.mode === "STATIC_NAVIGATION" && (
            <div className="cs-grounding-tag nav">
              CIVIQ Navigation Guide
            </div>
          )}

          <div className="cs-bubble-content">
            {renderSafeCivicContent(message.content, onNavigate)}
          </div>

          {(message.relatedPages?.length > 0 || message.sources?.length > 0) && (
            <div className="cs-bot-extras">
              {message.relatedPages?.length > 0 && (
                <div className="cs-route-links">
                  {message.relatedPages.map((pg) => (
                    <Link
                      key={pg.route}
                      href={pg.route}
                      className="cs-route-link-btn"
                      onClick={onNavigate}
                    >
                      {pg.title} →
                    </Link>
                  ))}
                </div>
              )}

              {message.sources?.length > 0 && (
                <div className="cs-sources-box">
                  <div className="cs-sources-title">Sources</div>
                  <ul className="cs-sources-list">
                    {message.sources.map((src, idx) => (
                      <li key={`${src.name}-${idx}`}>
                        {src.url ? (
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cs-source-link"
                          >
                            {src.name}
                          </a>
                        ) : (
                          <span>{src.name}</span>
                        )}
                        {src.detail ? ` — ${src.detail}` : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {!message.isWelcome && (
            <div className="cs-msg-actions">
              <button
                type="button"
                className="cs-action-btn"
                onClick={() => onCopy(message)}
              >
                {isCopied ? "Copied" : "Copy"}
              </button>
              {isLatestAssistant && (
                <button
                  type="button"
                  className="cs-action-btn"
                  disabled={isLoading}
                  onClick={onRegenerate}
                >
                  Regenerate
                </button>
              )}
            </div>
          )}
        </article>

        {formattedTime && <div className="cs-meta-bot">{formattedTime}</div>}
      </div>
    </div>
  );
}
