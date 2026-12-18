export function formatIndicatorValue(value, unit = "") {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "Unavailable";
  }
  const num = Number(value);
  const formatted = Number.isInteger(num)
    ? num.toLocaleString("en-IN")
    : num.toLocaleString("en-IN", { maximumFractionDigits: 2 });

  if (!unit) return formatted;
  if (unit === "%" || unit === "percent" || unit === "Percent") {
    return `${formatted}%`;
  }
  return `${formatted} ${unit}`;
}

export function formatCivicDate(value) {
  if (!value) return null;
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) return null;
  return new Date(parsed).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const SCALE_WORDS = [
  [/\btrillion\b/i, 1e12],
  [/\b(billion|bn)\b/i, 1e9],
  [/\b(million|mn)\b/i, 1e6],
  [/\bcrores?\b/i, 1e7],
  [/\blakhs?\b/i, 1e5],
];

// Raw count -> "1.45 billion" / "850.2 million" / "12,400" (international units, not crore/lakh).
export function formatLargeNumber(raw) {
  const num = Number(raw);
  if (raw === null || raw === undefined || Number.isNaN(num)) return "Unavailable";
  const abs = Math.abs(num);
  const fmt = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (abs >= 1e9) return `${fmt(num / 1e9)} billion`;
  if (abs >= 1e6) return `${fmt(num / 1e6)} million`;
  return fmt(num);
}

// A value plus its unit ("INR Crore", "USD Million", "Crore") -> "₹48.2 billion", "$3,760 billion".
// Units without a scale word or currency fall back to formatIndicatorValue.
export function formatScaledValue(value, unit = "") {
  const num = Number(value);
  if (value === null || value === undefined || Number.isNaN(num)) return "Unavailable";
  const u = String(unit || "");
  const scale = SCALE_WORDS.find(([re]) => re.test(u))?.[1];
  const symbol = /\bINR\b|₹|rupee/i.test(u) ? "₹" : /\bUSD\b|\$/i.test(u) ? "$" : "";
  if (!scale && !symbol) return formatIndicatorValue(value, unit);
  return `${symbol}${formatLargeNumber(num * (scale || 1))}`;
}
