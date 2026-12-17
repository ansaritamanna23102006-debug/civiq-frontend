import Link from "next/link";

export const ROUTE_CONTEXT_MAP = {
  "/": {
    module: "general",
    label: "CIVIQ Home",
    suggestions: [
      "Give me a quick guided tour of what I can explore on CIVIQ.",
      "Explain Fundamental Rights in India's Constitution clearly.",
      "What verified indicators and rankings does CIVIQ track?",
    ],
  },
  "/dashboard": {
    module: "dashboard",
    label: "India Dashboard",
    suggestions: [
      "Summarize the latest verified national indicators on CIVIQ.",
      "Explain the difference between nominal GDP and PPP GDP.",
      "Which sectors currently have verified observations on CIVIQ?",
    ],
  },
  "/explore": {
    module: "dashboard",
    label: "Explore Indicators",
    suggestions: [
      "What verified economic and social indicators are on CIVIQ?",
      "How does CIVIQ classify live vs estimate vs historical data?",
      "Where can I inspect healthcare and education trends?",
    ],
  },
  "/constitution": {
    module: "constitution",
    label: "Constitution & Rights",
    suggestions: [
      "Explain Fundamental Rights vs Directive Principles in simple terms.",
      "What does Article 21 protect in the Indian Constitution?",
      "How is the Constitution amended under Article 368?",
    ],
  },
  "/constitution-book": {
    module: "constitution",
    label: "Interactive Constitution Book",
    suggestions: [
      "Summarize the Preamble and its key constitutional values.",
      "What is the Basic Structure doctrine of the Indian Constitution?",
      "Explain Article 32 and constitutional remedies.",
    ],
  },
  "/history": {
    module: "history",
    label: "History of India (1947-2026)",
    suggestions: [
      "Summarize India's key constitutional milestones from 1947 to 1950.",
      "How did the 1991 economic reforms change India's growth?",
      "Highlight major post-independence space and scientific milestones.",
    ],
  },
  "/politics": {
    module: "politics",
    label: "Politics, MPs, MLAs & MPLADS",
    suggestions: [
      "What is the difference between Lok Sabha and Rajya Sabha?",
      "How do I inspect 2024 MP affidavits and MPLADS works?",
      "What do declared criminal cases in election affidavits signify legally?",
    ],
  },
  "/ruling-pm": {
    module: "politics",
    label: "Current Union Government",
    suggestions: [
      "Explain the constitutional role of the Prime Minister and Council of Ministers.",
      "How is the Union Executive accountable to Lok Sabha?",
      "How does India's federal division of powers work?",
    ],
  },
  "/manifesto": {
    module: "manifesto",
    label: "Party Manifestos",
    suggestions: [
      "How does CIVIQ document party manifestos without bias?",
      "What is the difference between a manifesto pledge and a verified outcome?",
      "How can I compare party promises across topics?",
    ],
  },
  "/promises": {
    module: "manifesto",
    label: "Manifesto Promises Tracker",
    suggestions: [
      "What implementation statuses are tracked for manifesto promises?",
      "How does CIVIQ classify supporting vs contradicting evidence?",
      "Summarize currently tracked manifesto promises on CIVIQ.",
    ],
  },
  "/fact-check": {
    module: "fact-check",
    label: "Fact-Check Explorer",
    suggestions: [
      "Show recently verified fact-checks available on CIVIQ.",
      "What verdict categories does CIVIQ use for public claims?",
      "Why does CIVIQ require primary sources for every verdict?",
    ],
  },
  "/rankings": {
    module: "rankings",
    label: "India & State Rankings",
    suggestions: [
      "Summarize India's verified global ranking positions on CIVIQ.",
      "Why do methodology differences matter when comparing rankings?",
      "How are Indian states compared using verified indicators?",
    ],
  },
  "/ranking": {
    module: "rankings",
    label: "India & State Rankings",
    suggestions: [
      "Summarize India's verified global ranking positions on CIVIQ.",
      "How can I compare state performance fairly?",
      "Explain what Z-score and min-max normalization mean in rankings.",
    ],
  },
  "/comparison": {
    module: "rankings",
    label: "Political & State Comparisons",
    suggestions: [
      "Compare Indian states using verified CIVIQ indicators.",
      "How can I compare political parties objectively on CIVIQ?",
      "Where can I inspect comparative manifesto categories?",
    ],
  },
  "/india-map": {
    module: "map",
    label: "Interactive India Map",
    suggestions: [
      "Which states and UTs have verified regional data on CIVIQ's map?",
      "How can I inspect regional indicators for a state?",
      "Why does CIVIQ omit unverified district boundaries?",
    ],
  },
  "/map": {
    module: "map",
    label: "Interactive India Map",
    suggestions: [
      "Explore verified state and Union Territory profiles on CIVIQ.",
      "How many Indian states vs Union Territories exist officially?",
      "Where can I check state air quality trends?",
    ],
  },
  "/aqi": {
    module: "environment",
    label: "National Air Quality Monitor",
    suggestions: [
      "Explain how India's National Air Quality Index (AQI) bands work.",
      "What verified environmental indicators does CIVIQ track?",
      "Explain PM2.5 vs PM10 and citizen health guidance.",
    ],
  },
  "/technology": {
    module: "technology",
    label: "Science & Technology",
    suggestions: [
      "What Indian science and technology initiatives are tracked on CIVIQ?",
      "Explain how Digital Public Infrastructure like UPI works.",
      "Summarize ISRO milestones documented on CIVIQ.",
    ],
  },
  "/news": {
    module: "news",
    label: "Verified News & Briefings",
    suggestions: [
      "Summarize recent verified news briefings on CIVIQ.",
      "How can I filter verified briefings by state or category?",
      "How does CIVIQ separate news facts from opinion?",
    ],
  },
};

export function resolvePageContext(pathname = "/") {
  const clean = (pathname || "/").split("?")[0].split("#")[0] || "/";
  if (ROUTE_CONTEXT_MAP[clean]) {
    return { currentPage: clean, ...ROUTE_CONTEXT_MAP[clean] };
  }
  if (clean.startsWith("/news/")) {
    return { currentPage: clean, ...ROUTE_CONTEXT_MAP["/news"] };
  }
  if (clean.startsWith("/indicators/")) {
    return { currentPage: clean, ...ROUTE_CONTEXT_MAP["/explore"] };
  }
  return { currentPage: clean, ...ROUTE_CONTEXT_MAP["/"] };
}

export function renderInlineFormatting(line, keyPrefix, onNavigate) {
  const nodes = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\((\/[a-zA-Z0-9_/-]+)\))/g;
  let lastIndex = 0;
  let match;
  let idx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(<strong key={`${keyPrefix}-b-${idx}`}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(<em key={`${keyPrefix}-i-${idx}`}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith("`") && token.endsWith("`")) {
      const inner = token.slice(1, -1);
      if (inner.startsWith("/") && /^\/[a-zA-Z0-9_/-]*$/.test(inner)) {
        nodes.push(
          <Link
            key={`${keyPrefix}-r-${idx}`}
            href={inner}
            className="cs-inline-route"
            onClick={onNavigate}
          >
            {inner}
          </Link>
        );
      } else {
        nodes.push(
          <code key={`${keyPrefix}-c-${idx}`} className="cs-inline-code">
            {inner}
          </code>
        );
      }
    } else if (match[2]) {
      const label = token.slice(1, token.indexOf("]("));
      const route = match[2];
      nodes.push(
        <Link
          key={`${keyPrefix}-l-${idx}`}
          href={route}
          className="cs-inline-route"
          onClick={onNavigate}
        >
          {label}
        </Link>
      );
    }
    lastIndex = match.index + token.length;
    idx += 1;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : line;
}

export function renderSafeCivicContent(text, onNavigate) {
  const lines = String(text || "").split(/\r?\n/);
  const blocks = [];
  let listItems = [];

  const flushList = (keyBase) => {
    if (listItems.length > 0) {
      blocks.push(
        <ul key={`ul-${keyBase}`} className="cs-md-list">
          {listItems.map((item, idx) => (
            <li key={`li-${keyBase}-${idx}`}>
              {renderInlineFormatting(item, `li-${keyBase}-${idx}`, onNavigate)}
            </li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList(index);
      return;
    }

    if (/^#{1,4}\s+/.test(trimmed)) {
      flushList(index);
      const heading = trimmed.replace(/^#{1,4}\s+/, "");
      blocks.push(
        <div key={`h-${index}`} className="cs-md-heading">
          {renderInlineFormatting(heading, `h-${index}`, onNavigate)}
        </div>
      );
      return;
    }

    if (/^[-*•]\s+/.test(trimmed)) {
      listItems.push(trimmed.replace(/^[-*•]\s+/, ""));
      return;
    }

    flushList(index);
    blocks.push(
      <p key={`p-${index}`} className="cs-md-para">
        {renderInlineFormatting(trimmed, `p-${index}`, onNavigate)}
      </p>
    );
  });

  flushList("end");
  return blocks;
}
