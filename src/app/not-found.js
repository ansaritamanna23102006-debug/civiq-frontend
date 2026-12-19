import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      <main className="civiq-container" style={{ flex: 1, padding: "4.5rem 1.5rem", textAlign: "center" }}>
        <div className="civiq-card" style={{ maxWidth: 520, margin: "0 auto", padding: "2.5rem" }}>
          <span className="civiq-badge civiq-badge-gold" style={{ marginBottom: "0.85rem" }}>404</span>
          <h1 className="civiq-h2" style={{ marginBottom: "0.55rem" }}>Page Not Found</h1>
          <p className="civiq-lead" style={{ fontSize: "0.95rem", marginBottom: "1.5rem" }}>
            The civic intelligence section you requested could not be found.
          </p>
          <Link href="/" className="btn-primary">
            Return to Perspective Prism Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
