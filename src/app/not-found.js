import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <h1 className="page-title">Page not found</h1>
      <p className="page-desc">The page you requested does not exist.</p>
      <Link href="/" className="btn">
        Go home
      </Link>
    </main>
  );
}
