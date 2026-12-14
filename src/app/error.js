"use client";

export default function Error({ error, reset }) {
  return (
    <main className="container">
      <h1 className="page-title">Something went wrong</h1>
      <p className="page-desc">{error?.message || "An unexpected error occurred."}</p>
      <button type="button" className="btn" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
