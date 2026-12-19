// Illustrative mock datasets for Perspective Prism Frontend Demonstration.
// Clearly distinguished in UI with illustrative labels.

export const HERO_STATS = [
  { id: "pop", value: "1.43 Billion", label: "Population of India (Est.)", icon: "users" },
  { id: "gdp", value: "₹ 3.7T", label: "India's GDP (2024, Illustrative)", icon: "trend" },
  { id: "life", value: "69.7 Years", label: "Life Expectancy", icon: "heart" },
  { id: "crime", value: "4.5%", label: "Crime Rate Index (Mock)", icon: "shield" },
  { id: "rank", value: "5th", label: "Largest Economy", icon: "globe" },
];

export const BEYOND_HEADLINES_CATEGORIES = [
  {
    id: "economy",
    title: "Economy",
    kicker: "Macro & Fiscal Intelligence",
    desc: "Track GDP expansion, inflation moderation, UPI digital velocity, and manufacturing output.",
    image: "/images/cat-economy.jpg",
    href: "/dashboard",
    metric: "6.8% Est. Real Growth",
  },
  {
    id: "democracy",
    title: "Democracy",
    kicker: "Institutions & Elections",
    desc: "Understand Lok Sabha & Rajya Sabha structure, voter turnout, and constitutional safeguards.",
    image: "/images/cat-democracy.jpg",
    href: "/politics",
    metric: "543 Lok Sabha Constituencies",
  },
  {
    id: "technology",
    title: "Technology",
    kicker: "Digital Public Infrastructure",
    desc: "Explore Aadhaar, UPI, ONDC, space exploration milestones, and national R&D indicators.",
    image: "/images/cat-technology.jpg",
    href: "/technology",
    metric: "14B+ Monthly UPI Txns",
  },
  {
    id: "development",
    title: "National Development",
    kicker: "Connectivity & Energy",
    desc: "Follow highway corridors, rail electrification, renewable solar capacity, and urban transit.",
    image: "/images/cat-development.jpg",
    href: "/map",
    metric: "28 States & 8 UTs Tracked",
  },
];

export const GDP_GROWTH_SERIES = [
  { label: "2019", value: 3.9, target: 5.5 },
  { label: "2020", value: -5.8, target: 4.0 },
  { label: "2021", value: 9.1, target: 6.5 },
  { label: "2022", value: 7.0, target: 6.8 },
  { label: "2023", value: 8.2, target: 7.0 },
  { label: "2024", value: 6.8, target: 7.0 },
  { label: "2025*", value: 6.6, target: 6.9 },
];

export const POPULATION_TREND_SERIES = [
  { label: "1971", value: 548, urban: 20 },
  { label: "1981", value: 683, urban: 23 },
  { label: "1991", value: 846, urban: 26 },
  { label: "2001", value: 1028, urban: 28 },
  { label: "2011", value: 1210, urban: 31 },
  { label: "2021*", value: 1380, urban: 35 },
  { label: "2025*", value: 1435, urban: 37 },
];

export const HEALTHCARE_INDICATORS = [
  { label: "Institutional Births (%)", value: 88.6, display: "88.6%", color: "#D7141E" },
  { label: "Child Immunisation Coverage (%)", value: 76.4, display: "76.4%", color: "#138808" },
  { label: "Health Insurance Household Cover", value: 41.0, display: "41.0%", color: "#D4A017" },
  { label: "Rural Primary Health Access", value: 72.5, display: "72.5%", color: "#17233B" },
];

export const EDUCATION_INDICATORS = [
  { label: "National Youth Literacy (15–24)", value: 92.4, display: "92.4%", color: "#17233B" },
  { label: "Overall Adult Literacy Est.", value: 77.7, display: "77.7%", color: "#D7141E" },
  { label: "Secondary Gross Enrolment", value: 79.6, display: "79.6%", color: "#D4A017" },
  { label: "Higher Education GER", value: 28.4, display: "28.4%", color: "#138808" },
];

export const DASHBOARD_KPIS = [
  { id: "population", label: "Population", value: "1.43 B", meta: "2025 Est.", category: "Demographics", tone: "navy" },
  { id: "gdp", label: "Nominal GDP (Illustrative)", value: "$3.94 T", meta: "FY 2024–25", category: "Economy", tone: "red" },
  { id: "growth", label: "Real GDP Growth", value: "6.8%", meta: "YoY", category: "Economy", tone: "green" },
  { id: "inflation", label: "CPI Inflation", value: "4.8%", meta: "Annual Avg", category: "Economy", tone: "gold" },
  { id: "unemployment", label: "Urban Unemployment", value: "6.4%", meta: "PLFS Est.", category: "Economy", tone: "navy" },
  { id: "life", label: "Life Expectancy", value: "69.7 yrs", meta: "National", category: "Social", tone: "red" },
  { id: "literacy", label: "Literacy Rate", value: "77.7%", meta: "Survey Est.", category: "Social", tone: "green" },
  { id: "healthcare", label: "Healthcare Spend / GDP", value: "2.1%", meta: "Public + State", category: "Social", tone: "gold" },
  { id: "aqi", label: "Metro Avg AQI (Mock)", value: "138", meta: "Moderate–Poor", category: "Environment", tone: "red" },
];

export const ECONOMIC_SECTORS = [
  { label: "Services", value: 54.6, color: "#D7141E" },
  { label: "Industry & Mfg.", value: 27.2, color: "#17233B" },
  { label: "Agriculture & Allied", value: 18.2, color: "#D4A017" },
];

export const STATE_GDP_TOP = [
  { label: "Maharashtra", value: 42.5, display: "₹42.5L Cr", color: "#D7141E" },
  { label: "Tamil Nadu", value: 28.3, display: "₹28.3L Cr", color: "#17233B" },
  { label: "Uttar Pradesh", value: 25.5, display: "₹25.5L Cr", color: "#D4A017" },
  { label: "Karnataka", value: 25.0, display: "₹25.0L Cr", color: "#138808" },
  { label: "Gujarat", value: 24.1, display: "₹24.1L Cr", color: "#970D16" },
];

export const HEALTH_EDU_COMPARISON = [
  { label: "Kerala", value: 94, secondary: 89 },
  { label: "Tamil Nadu", value: 84, secondary: 82 },
  { label: "Maharashtra", value: 83, secondary: 78 },
  { label: "Gujarat", value: 79, secondary: 74 },
  { label: "India Avg", value: 78, secondary: 72 },
  { label: "Bihar", value: 64, secondary: 61 },
];

export const LATEST_CIVIC_UPDATES = [
  {
    date: "Dec 2026 (Mock)",
    tag: "Economy",
    title: "Services & Digital Exports Maintain Momentum Across Q3 Indicators",
    summary: "Illustrative bulletin summarizing urban consumption stability and logistics corridor expansion.",
  },
  {
    date: "Nov 2026 (Mock)",
    tag: "Governance",
    title: "Parliament Winter Session Legislative Business Summary Published",
    summary: "Review committee referrals, attendance statistics, and starred questions across both Houses.",
  },
  {
    date: "Oct 2026 (Mock)",
    tag: "Development",
    title: "Renewable Grid Share Reaches Illustrative Milestone in Western Corridor",
    summary: "Solar and wind hybrid capacity additions tracked across Gujarat and Rajasthan.",
  },
];

export const GLOBAL_PERSPECTIVE_CARDS = [
  { title: "Economy", rank: "#5 Nominal / #3 PPP", metric: "G20 Major Growth Engine", href: "/ranking" },
  { title: "Healthcare", rank: "Improving Access", metric: "Expanding Primary Coverage", href: "/ranking" },
  { title: "Education", rank: "Largest Youth Cohort", metric: "STEM & Higher Ed Scale", href: "/ranking" },
  { title: "Innovation", rank: "Top 40 Global Index", metric: "Startup & Patent Surge", href: "/ranking" },
  { title: "Technology", rank: "#1 Real-Time Payments", metric: "DPI Global Benchmark", href: "/ranking" },
  { title: "Human Development", rank: "Medium HDI Tier", metric: "Long-Term Upward Trend", href: "/ranking" },
];
