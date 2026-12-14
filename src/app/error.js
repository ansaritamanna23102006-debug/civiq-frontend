"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Error({ error, reset }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      <main className="civiq-container" style={{ flex: 1, padding: "4rem 1.5rem", textAlign: "center" }}>
        <div className="civiq-card" style={{ maxWidth: 520, margin: "0 auto", padding: "2.25rem" }}>
          <span className="civiq-badge civiq-badge-red" style={{ marginBottom: "0.75rem" }}>Error</span>
          <h1 className="civiq-h2" style={{ marginBottom: "0.5rem" }}>Something went wrong</h1>
          <p className="civiq-lead" style={{ fontSize: "0.95rem", marginBottom: "1.5rem" }}>
            {error?.message || "An unexpected error occurred while loading this page."}
          </p>
          <button type="button" className="btn-primary" onClick={() => reset()}>
            Try again
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
