import Link from "next/link";

const REPORTS = [
  {
    title: "The real story behind electoral bonds",
    subtitle: "Tracing donations through public disclosures.",
    tag: "Campaign Finance",
    gradient: "linear-gradient(135deg, #D7141E 0%, #DF7A19 100%)",
    href: "/promises",
  },
  {
    title: "Air quality crisis in North India",
    subtitle: "Who monitors the air, and who is accountable.",
    tag: "Environment",
    gradient: "linear-gradient(135deg, #1E2424 0%, #9E7C0A 100%)",
    href: "/dashboard",
  },
  {
    title: "The cost of political promises",
    subtitle: "Manifesto pledges set against budgets and delivery.",
    tag: "Accountability",
    gradient: "linear-gradient(135deg, #DF890D 0%, #970D16 100%)",
    href: "/manifesto",
  },
];

export default function InvestigationsPage() {
  return (
    <section style={{ backgroundColor: "#FBF1DE", padding: "3.25rem 0 4.5rem" }}>
      <div className="civiq-container" style={{ maxWidth: 1080 }}>
        <div style={{ marginBottom: "2rem" }}>
          <span className="civiq-badge civiq-badge-gold" style={{ marginBottom: "0.7rem" }}>
            Editorial Reports
          </span>
          <h1
            style={{
              fontFamily: '"Poppins", "Inter", sans-serif',
              fontSize: "clamp(1.9rem, 3.5vw, 2.65rem)",
              color: "#17181D",
              marginBottom: "0.6rem",
            }}
          >
            In-depth reports on issues that matter.
          </h1>
          <p style={{ color: "#5D6068", maxWidth: 560 }}>
            Concise investigations built on public data, documents, and institutional disclosures.
          </p>
        </div>

        <div className="grid-3">
          {REPORTS.map((report) => (
            <Link
              key={report.title}
              href={report.href}
              className="civiq-card civiq-card-hover"
              style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}
            >
              <div style={{ height: 150, background: report.gradient }} />
              <div style={{ padding: "1.25rem" }}>
                <span className="civiq-badge civiq-badge-muted" style={{ marginBottom: "0.55rem" }}>
                  {report.tag}
                </span>
                <h2 style={{ fontFamily: '"Poppins", "Inter", sans-serif', fontSize: "1.12rem", marginBottom: "0.35rem" }}>
                  {report.title}
                </h2>
                <p style={{ fontSize: "0.86rem", color: "#5D6068" }}>{report.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
