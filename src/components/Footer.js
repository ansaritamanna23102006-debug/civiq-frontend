import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#171717",
        color: "rgba(255, 249, 241, 0.86)",
        borderTop: "3px solid var(--civiq-gold)",
        padding: "2.5rem 0 1.5rem",
      }}
    >
      <div
        style={{
          maxWidth: 1160,
          margin: "0 auto",
          padding: "0 1.5rem 2.25rem",
          borderBottom: "1px solid rgba(255, 255, 255, 0.14)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "2rem",
        }}
      >
        <div>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: "#FFFFFF",
              padding: "0.35rem 0.7rem",
              borderRadius: 10,
            }}
            aria-label="CIVIQ home"
          >
<<<<<<< Updated upstream
            <span
              aria-hidden="true"
              style={{
                width: 24,
                height: 24,
                borderRadius: 6,
                backgroundColor: "var(--civiq-red)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#FFFFFF" }} />
            </span>
            <span style={{ fontFamily: '"Poppins", "Inter", sans-serif', fontSize: "1.05rem", letterSpacing: "0.02em" }}>
              CIVIQ
            </span>
=======
            <img
              src="/images/civiq-logo.png"
              alt="CIVIQ — Understand India. Decide Better."
              style={{ height: 42, width: "auto", objectFit: "contain", display: "block" }}
            />
>>>>>>> Stashed changes
          </Link >
    <p style={{ marginTop: "0.6rem", fontSize: "0.86rem", color: "rgba(255, 255, 255, 0.72)" }}>
      Facts. Evidence. Transparency.
    </p>
        </div >

        <div>
          <h3 style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--civiq-gold)", marginBottom: "0.75rem" }}>Quick links</h3>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.45rem", fontSize: "0.86rem" }}>
            <li><Link href="/fact-check">Fact Check</Link></li>
            <li><Link href="/comparison">Comparison</Link></li>
            <li><Link href="/scanner">Scanner</Link></li>
          </ul>
        </div>

        <div>
          <h3 style={{ fontSize: "0.8rem", fontWeight: 600, color: "#E0A526", marginBottom: "0.75rem" }}>Resources</h3>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.45rem", fontSize: "0.86rem" }}>
            <li><Link href="/investigations">Reports</Link></li>
            <li><Link href="/sources">Methodology</Link></li>
            <li><Link href="/dashboard">Dashboard</Link></li>
            <li><Link href="/login">Login</Link></li>
          </ul>
        </div>
      </div >

    <div
      style={{
        maxWidth: 1160,
        margin: "0 auto",
        padding: "1.35rem 1.5rem 0",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "1rem",
        fontSize: "0.8rem",
        color: "rgba(255, 255, 255, 0.65)",
      }}
    >
      <p>&copy; 2026 CIVIQ. All rights reserved.</p>
      <div style={{ display: "flex", gap: "1.25rem" }}>
        <Link href="/about">Privacy Policy</Link>
        <Link href="/faq">Terms of Use</Link>
      </div>
    </div>
    </footer >
  );
}
