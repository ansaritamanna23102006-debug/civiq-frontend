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
