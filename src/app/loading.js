export default function Loading() {
  return (
    <main className="civiq-container" style={{ padding: "4rem 1.5rem", textAlign: "center" }}>
      <div className="civiq-card" style={{ maxWidth: 360, margin: "0 auto", padding: "1.75rem" }}>
        <div style={{ fontWeight: 800, color: "var(--civiq-navy)", marginBottom: "0.25rem" }}>Loading Perspective Prism...</div>
        <div style={{ fontSize: "0.85rem", color: "var(--civiq-text-muted)" }}>Preparing civic intelligence data</div>
      </div>
    </main>
  );
}
