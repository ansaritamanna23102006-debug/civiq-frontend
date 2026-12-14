"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/UI";
import { ArrowRightIcon, CiviqLogo, SparklesIcon } from "@/components/Icons";
import { ASSISTANT_PRESET_RESPONSES } from "@/data/accountabilityData";

const SUGGESTED_QUESTIONS = [
  "How does India's Parliament work?",
  "What is India's GDP?",
  "How does the Constitution protect citizens?",
  "What is the difference between Lok Sabha and Rajya Sabha?",
  "How can I compare political representatives?",
];

const INITIAL_HISTORY = [
  {
    id: "conv-1",
    title: "Parliament & Lok Sabha Structure",
    messages: [
      { role: "user", text: "How does India's Parliament work?" },
      {
        role: "assistant",
        text: ASSISTANT_PRESET_RESPONSES[0].answer,
        links: ASSISTANT_PRESET_RESPONSES[0].links,
      },
    ],
  },
  {
    id: "conv-2",
    title: "Fundamental Rights & Article 32",
    messages: [
      { role: "user", text: "How does the Constitution protect citizens?" },
      {
        role: "assistant",
        text: ASSISTANT_PRESET_RESPONSES[2].answer,
        links: ASSISTANT_PRESET_RESPONSES[2].links,
      },
    ],
  },
];

function getMockResponse(query) {
  const q = query.toLowerCase();
  for (const preset of ASSISTANT_PRESET_RESPONSES) {
    if (preset.keywords.some((kw) => q.includes(kw))) {
      return { text: preset.answer, links: preset.links };
    }
  }
  return {
    text: `Here is an illustrative civic briefing for "${query}": CIVIQ organizes public data across the National Dashboard, Constitutional Book, Political Directory, State Map, and Promises Tracker without connecting to external AI APIs. Explore the linked modules below for structured records.`,
    links: [
      { label: "National Dashboard", href: "/dashboard" },
      { label: "Constitution Book", href: "/constitution-book" },
      { label: "India Map", href: "/map" },
    ],
  };
}

export default function AssistantPage() {
  const [conversations, setConversations] = useState(INITIAL_HISTORY);
  const [activeConvId, setActiveConvId] = useState(null); // null shows welcome screen
  const [input, setInput] = useState("");

  const activeConv = conversations.find((c) => c.id === activeConvId) || null;

  const startNewChat = () => {
    setActiveConvId(null);
    setInput("");
  };

  const sendQuestion = (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const reply = getMockResponse(trimmed);
    const userMsg = { role: "user", text: trimmed };
    const botMsg = { role: "assistant", text: reply.text, links: reply.links };

    if (!activeConvId) {
      const newId = `conv-${Date.now()}`;
      const newConv = {
        id: newId,
        title: trimmed.length > 34 ? `${trimmed.slice(0, 34)}...` : trimmed,
        messages: [userMsg, botMsg],
      };
      setConversations((prev) => [newConv, ...prev]);
      setActiveConvId(newId);
    } else {
      setConversations((prev) =>
        prev.map((c) => (c.id === activeConvId ? { ...c, messages: [...c.messages, userMsg, botMsg] } : c))
      );
    }
    setInput("");
  };

  return (
    <div>
      <PageHeader
        kicker="Interactive Civic Q&A UI"
        title="Ask. Explore. Understand India."
        description="Explore simulated civic intelligence Q&A workflows covering Parliament, India's economy, Constitutional rights, and accountability tools."
        badge={
          <span className="illustrative-note">
            Frontend-only demonstration UI &bull; Uses curated mock civic responses (No live AI API)
          </span>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
        <div className="assistant-shell">
          {/* Sidebar */}
          <aside className="assistant-sidebar">
            <button type="button" className="btn-primary" style={{ width: "100%" }} onClick={startNewChat}>
              + New Chat
            </button>

            <div style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--civiq-text-muted)", marginTop: "0.35rem" }}>
              Previous Conversations
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", flex: 1, overflowY: "auto" }}>
              {conversations.map((c) => {
                const active = c.id === activeConvId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveConvId(c.id)}
                    style={{
                      textAlign: "left",
                      padding: "0.7rem 0.8rem",
                      borderRadius: "10px",
                      border: active ? "1px solid var(--civiq-red)" : "1px solid var(--civiq-border)",
                      background: active ? "var(--civiq-white)" : "rgba(255,255,255,0.55)",
                      color: active ? "var(--civiq-red-deep)" : "var(--civiq-navy)",
                      fontSize: "0.85rem",
                      fontWeight: active ? 700 : 600,
                      cursor: "pointer",
                    }}
                  >
                    {c.title}
                  </button>
                );
              })}
            </div>

            <div style={{ fontSize: "0.75rem", color: "var(--civiq-text-muted)", borderTop: "1px solid var(--civiq-border)", paddingTop: "0.75rem" }}>
              CIVIQ Assistant &bull; Facts. Not Opinions.
            </div>
          </aside>

          {/* Main Chat Workspace */}
          <div className="assistant-main">
            <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem" }}>
              {!activeConv ? (
                <div style={{ maxWidth: 620, margin: "2rem auto 0", textAlign: "center" }}>
                  <div style={{ display: "inline-flex", marginBottom: "0.9rem" }}>
                    <CiviqLogo size={48} />
                  </div>
                  <h2 className="civiq-h2" style={{ marginBottom: "0.5rem" }}>
                    Ask. Explore. Understand India.
                  </h2>
                  <p style={{ color: "var(--civiq-text-muted)", fontSize: "0.95rem", marginBottom: "1.75rem" }}>
                    Select a suggested civic question below or type your own query to preview CIVIQ&apos;s structured, neutral briefing format.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", textAlign: "left" }}>
                    {SUGGESTED_QUESTIONS.map((sq) => (
                      <button
                        key={sq}
                        type="button"
                        onClick={() => sendQuestion(sq)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.75rem",
                          padding: "0.85rem 1rem",
                          borderRadius: "12px",
                          border: "1px solid var(--civiq-border)",
                          background: "var(--civiq-offwhite)",
                          cursor: "pointer",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                          color: "var(--civiq-navy)",
                        }}
                      >
                        <span style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                          <span style={{ color: "var(--civiq-red)" }}>
                            <SparklesIcon size={16} />
                          </span>
                          {sq}
                        </span>
                        <ArrowRightIcon size={15} />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {activeConv.messages.map((msg, i) => (
                    <div
                      key={i}
                      style={{
                        alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                        maxWidth: "82%",
                        padding: "0.95rem 1.15rem",
                        borderRadius: "14px",
                        background: msg.role === "user" ? "var(--civiq-navy)" : "var(--civiq-cream)",
                        color: msg.role === "user" ? "#FFFFFF" : "var(--civiq-text)",
                        border: msg.role === "user" ? "none" : "1px solid var(--civiq-border)",
                      }}
                    >
                      <div style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", marginBottom: "0.3rem", opacity: 0.75 }}>
                        {msg.role === "user" ? "Citizen Query" : "CIVIQ Civic Brief (Mock)"}
                      </div>
                      <p style={{ fontSize: "0.93rem", lineHeight: 1.6 }}>{msg.text}</p>
                      {msg.links && msg.links.length > 0 && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginTop: "0.75rem" }}>
                          {msg.links.map((lk) => (
                            <Link key={lk.href} href={lk.href} className="civiq-badge civiq-badge-red" style={{ fontSize: "0.75rem" }}>
                              {lk.label} →
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              style={{
                padding: "1rem 1.25rem",
                borderTop: "1px solid var(--civiq-border)",
                background: "var(--civiq-offwhite)",
                display: "flex",
                gap: "0.75rem",
              }}
            >
              <input
                type="text"
                className="civiq-input"
                placeholder="Ask about Parliament, GDP, Fundamental Rights, or state metrics..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit" className="btn-primary btn-sm" style={{ flexShrink: 0, padding: "0 1.35rem" }}>
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
