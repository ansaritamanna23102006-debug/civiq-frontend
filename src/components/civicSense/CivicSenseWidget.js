"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/apiClient";
import CivicSenseChatWindow from "./CivicSenseChatWindow";
import CivicSenseLauncher from "./CivicSenseLauncher";
import { resolvePageContext } from "./civicSenseContextMap";
import "./CivicSenseWidget.css";

const STORAGE_MESSAGES_KEY = "civiq_civic_sense_messages_v2";
const STORAGE_CONVID_KEY = "civiq_civic_sense_conv_id_v1";
const STORAGE_SESSION_KEY = "civiq_civic_sense_session_v1";

function ensureSessionId() {
  if (typeof window === "undefined") return "cs_ssr_session";
  let existing = window.sessionStorage.getItem(STORAGE_SESSION_KEY);
  if (existing && /^[a-zA-Z0-9_-]{8,80}$/.test(existing)) {
    return existing;
  }
  const randomPart =
    typeof window.crypto?.randomUUID === "function"
      ? window.crypto.randomUUID().replace(/-/g, "")
      : `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  existing = `cs_sess_${randomPart}`;
  window.sessionStorage.setItem(STORAGE_SESSION_KEY, existing);
  return existing;
}

// How far (px) a rect must move to sit fully inside the viewport
function viewportNudge(rect) {
  const dx = Math.max(0, -rect.left) - Math.max(0, rect.right - window.innerWidth);
  const dy = Math.max(0, -rect.top) - Math.max(0, rect.bottom - window.innerHeight);
  return { dx, dy };
}

export default function CivicSenseWidget({ isEmbedded = false }) {
  const pathname = usePathname() || "/";
  const { isAuthenticated } = useAuth();
  const pageContext = useMemo(() => resolvePageContext(pathname), [pathname]);

  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [input, setInput] = useState("");
  const [responseDepth, setResponseDepth] = useState("concise");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [lastFailedPrompt, setLastFailedPrompt] = useState("");
  const [copiedMsgId, setCopiedMsgId] = useState(null);

  const closeTimerRef = useRef(null);

  // Drag: offset from the default bottom-right anchor; header (open) or launcher (closed) is the handle
  const rootRef = useRef(null);
  const dragRef = useRef(null);
  const draggedRef = useRef(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleDragStart = (e) => {
    if (e.button !== 0) return;
    const onHandle = e.target.closest(".cs-header, .cs-launcher-circle");
    if (!onHandle || e.target.closest(".cs-menu-wrap")) return;
    const rect = rootRef.current.getBoundingClientRect();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      base: offset,
      minX: offset.x - rect.left,
      maxX: offset.x + window.innerWidth - rect.right,
      minY: offset.y - rect.top,
      maxY: offset.y + window.innerHeight - rect.bottom,
    };
    draggedRef.current = false;
  };

  const handleDragMove = (e) => {
    const d = dragRef.current;
    if (!d) return;
    const mx = e.clientX - d.startX;
    const my = e.clientY - d.startY;
    if (!draggedRef.current) {
      if (Math.hypot(mx, my) < 5) return; // below this it's a click, not a drag
      draggedRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setOffset({
      x: Math.min(d.maxX, Math.max(d.minX, d.base.x + mx)),
      y: Math.min(d.maxY, Math.max(d.minY, d.base.y + my)),
    });
  };

  const handleDragEnd = () => {
    dragRef.current = null;
  };

  // Opening grows the window up-left from the anchor; pull it back on screen if needed
  useLayoutEffect(() => {
    if (!rootRef.current || (offset.x === 0 && offset.y === 0)) return;
    const { dx, dy } = viewportNudge(rootRef.current.getBoundingClientRect());
    if (dx || dy) setOffset((o) => ({ x: o.x + dx, y: o.y + dy }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const savedMsgs = window.sessionStorage.getItem(STORAGE_MESSAGES_KEY);
      const savedConvId = window.sessionStorage.getItem(STORAGE_CONVID_KEY);
      if (savedMsgs) {
        const parsed = JSON.parse(savedMsgs);
        if (Array.isArray(parsed)) setMessages(parsed);
      }
      if (savedConvId) setConversationId(savedConvId);
    } catch {
      // Ignore invalid session storage
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.sessionStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(messages.slice(-24)));
      if (conversationId) {
        window.sessionStorage.setItem(STORAGE_CONVID_KEY, conversationId);
      } else {
        window.sessionStorage.removeItem(STORAGE_CONVID_KEY);
      }
    } catch {
      // Ignore quota errors
    }
  }, [messages, conversationId]);

  useEffect(() => {
    let active = true;
    const checkHealth = () => {
      apiRequest("/ai/civic-sense/health", { auth: false, timeoutMs: 5000 })
        .then((res) => {
          if (active) {
            const payload = res?.configured !== undefined ? res : res?.data;
            setIsAvailable(Boolean(payload?.configured));
          }
        })
        .catch(() => {
          if (active) setIsAvailable(false);
        });
    };
    checkHealth();
    return () => {
      active = false;
    };
  }, [isOpen, isEmbedded]);

  const openChat = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsClosing(false);
    setIsOpen(true);
  };

  const closeChat = () => {
    if (!isOpen || isEmbedded) return;
    setIsClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 180);
  };

  useEffect(() => {
    if (!isOpen || isEmbedded) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeChat();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  const sendQuestion = async (rawText, { skipUserAppend = false } = {}) => {
    const trimmed = String(rawText || "").trim();
    if (!trimmed || isLoading) return;

    setErrorMsg("");
    setLastFailedPrompt("");
    const sessionId = ensureSessionId();

    if (!skipUserAppend) {
      setMessages((prev) => [
        ...prev,
        {
          id: `u_${Date.now()}`,
          role: "user",
          content: trimmed,
          createdAt: new Date().toISOString(),
        },
      ]);
      setInput("");
    }

    setIsLoading(true);

    const requestBody = {
      message: trimmed,
      conversationId: conversationId || undefined,
      sessionId,
      context: {
        currentPage: pageContext.currentPage,
        selectedModule: pageContext.module,
        responseDepth,
      },
    };

    try {
      let res;
      try {
        res = await apiRequest("/ai/civic-sense/chat", {
          method: "POST",
          auth: Boolean(isAuthenticated),
          body: requestBody,
          timeoutMs: 30000,
        });
      } catch (err) {
        if (err?.status === 401 && isAuthenticated) {
          res = await apiRequest("/ai/civic-sense/chat", {
            method: "POST",
            auth: false,
            body: requestBody,
            timeoutMs: 30000,
          });
        } else {
          throw err;
        }
      }

      const data = res?.reply !== undefined ? res : res?.data || {};
      setIsAvailable(true);
      if (data.conversationId) {
        setConversationId(data.conversationId);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: "assistant",
          content: data.reply || "No response received.",
          sources: Array.isArray(data.sources) ? data.sources : [],
          relatedPages: Array.isArray(data.relatedPages) ? data.relatedPages : [],
          grounding: data.grounding || null,
          promptUsed: trimmed,
          createdAt: new Date().toISOString(),
        },
      ]);
    } catch (err) {
      setLastFailedPrompt(trimmed);
      setErrorMsg(
        err?.message || "Civic Sense could not respond right now. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const resetConversation = async () => {
    const prevId = conversationId;
    const sessionId = ensureSessionId();
    setMessages([]);
    setConversationId(null);
    setErrorMsg("");
    setLastFailedPrompt("");
    if (prevId) {
      apiRequest(`/ai/civic-sense/conversations/${encodeURIComponent(prevId)}`, {
        method: "DELETE",
        auth: Boolean(isAuthenticated),
        query: { sessionId },
        timeoutMs: 5000,
      }).catch(() => {});
    }
  };

  const handleRegenerate = () => {
    const lastAssistant = [...messages].reverse().find((m) => m.role === "assistant");
    const targetPrompt =
      lastAssistant?.promptUsed ||
      [...messages].reverse().find((m) => m.role === "user")?.content;
    if (!targetPrompt || isLoading) return;
    setMessages((prev) => {
      const idx = prev.map((m) => m.role).lastIndexOf("assistant");
      if (idx === -1) return prev;
      return [...prev.slice(0, idx), ...prev.slice(idx + 1)];
    });
    sendQuestion(targetPrompt, { skipUserAppend: true });
  };

  const handleCopy = async (msg) => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedMsgId(msg.id);
      setTimeout(() => setCopiedMsgId(null), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  if (isEmbedded) {
    return (
      <div className="cs-embedded-host" data-testid="civic-sense-embedded">
        <CivicSenseChatWindow
          isOpen
          isClosing={false}
          isEmbedded
          isAvailable={isAvailable}
          messages={messages}
          input={input}
          onInputChange={setInput}
          onSend={sendQuestion}
          isLoading={isLoading}
          errorMsg={errorMsg}
          lastFailedPrompt={lastFailedPrompt}
          responseDepth={responseDepth}
          copiedMsgId={copiedMsgId}
          onToggleDepth={() =>
            setResponseDepth((d) => (d === "concise" ? "detailed" : "concise"))
          }
          onNewConversation={resetConversation}
          onClose={closeChat}
          onCopy={handleCopy}
          onRegenerate={handleRegenerate}
          onNavigate={() => {}}
        />
      </div>
    );
  }

  // Avoid showing duplicate floating launcher when user is already on /assistant
  if (pathname === "/assistant") {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className={`cs-widget-root ${isOpen ? "is-open" : ""}`}
      data-testid="civic-sense-widget"
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      onPointerDown={handleDragStart}
      onPointerMove={handleDragMove}
      onPointerUp={handleDragEnd}
      onPointerCancel={handleDragEnd}
      onClickCapture={(e) => {
        // a drag that ends on the launcher must not also toggle it
        if (draggedRef.current) {
          e.preventDefault();
          e.stopPropagation();
          draggedRef.current = false;
        }
      }}
    >
      <CivicSenseChatWindow
        isOpen={isOpen}
        isClosing={isClosing}
        isAvailable={isAvailable}
        messages={messages}
        input={input}
        onInputChange={setInput}
        onSend={sendQuestion}
        isLoading={isLoading}
        errorMsg={errorMsg}
        lastFailedPrompt={lastFailedPrompt}
        responseDepth={responseDepth}
        copiedMsgId={copiedMsgId}
        onToggleDepth={() =>
          setResponseDepth((d) => (d === "concise" ? "detailed" : "concise"))
        }
        onNewConversation={resetConversation}
        onClose={closeChat}
        onCopy={handleCopy}
        onRegenerate={handleRegenerate}
        onNavigate={closeChat}
      />

      <CivicSenseLauncher
        isOpen={isOpen && !isClosing}
        onToggle={() => (isOpen ? closeChat() : openChat())}
      />
    </div>
  );
}
