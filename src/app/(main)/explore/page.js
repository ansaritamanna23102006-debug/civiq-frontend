import Link from "next/link";

const PORTALS = [
  { title: "Fact Check", desc: "Sample claim verdicts with sources.", href: "/fact-check" },
  { title: "Comparison", desc: "Compare leaders and records side by side.", href: "/comparison" },
  { title: "Person Scanner", desc: "Search public figures and affidavits.", href: "/scanner" },
  { title: "Investigations", desc: "Concise reports on public disclosures.", href: "/investigations" },
  { title: "National Dashboard", desc: "GDP, population, CPI & social charts.", href: "/dashboard" },
  { title: "India Map", desc: "State-by-state leadership and indicators.", href: "/map" },
  { title: "Constitution", desc: "Rights, duties & digital Constitution reader.", href: "/constitution" },
  { title: "History (1947–2026)", desc: "Timeline of democratic & economic milestones.", href: "/history" },
  { title: "Political Parties", desc: "National & regional party directory.", href: "/politics" },
  { title: "Manifestos & Promises", desc: "Pledges tracked against delivery status.", href: "/promises" },
  { title: "Global Rankings", desc: "India across 10 international indices.", href: "/ranking" },
  { title: "CIVIQ Assistant", desc: "Simulated civic Q&A helper.", href: "/assistant" },
];

export default function ExplorePage() {
  return (
    <section style={{ backgroundColor: "#FFFAF3", padding: "3.25rem 0 4.5rem" }}>
      <div className="civiq-container" style={{ maxWidth: 1120 }}>
        <div style={{ marginBottom: "2rem" }}>
          <span className="civiq-badge civiq-badge-gold" style={{ marginBottom: "0.7rem" }}>
            CIVIQ Directory
          </span>
          <h1
            style={{
              fontFamily: '"Fraunces", Georgia, serif',
              fontSize: "clamp(1.9rem, 3.5vw, 2.65rem)",
              color: "#17181D",
              marginBottom: "0.6rem",
            }}
          >
            Explore CIVIQ Pages
          </h1>
          <p style={{ color: "#5D6068", maxWidth: 560 }}>
            Jump directly to any focused civic verification or research page.
          </p>
        </div>

        <div className="grid-3">
          {PORTALS.map((portal) => (
            <Link
              key={portal.href}
              href={portal.href}
              className="civiq-card civiq-card-hover"
              style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.65rem" }}
            >
              <div>
                <h2 style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: "1.12rem", marginBottom: "0.25rem" }}>
                  {portal.title}
                </h2>
                <p style={{ fontSize: "0.86rem", color: "#5D6068" }}>{portal.desc}</p>
              </div>
              <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "#C8102E" }}>Open &rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
