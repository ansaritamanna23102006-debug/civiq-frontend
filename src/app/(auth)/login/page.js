import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="auth-box">
      <h1 className="page-title">Login</h1>
      <p className="page-desc">Sign in to your Civiq account.</p>
      <form>
        <label className="field">
          <span>Email</span>
          <input type="email" name="email" placeholder="you@example.com" required />
        </label>
        <label className="field">
          <span>Password</span>
          <input type="password" name="password" required />
        </label>
        <button type="submit" className="btn">
          Login
        </button>
      </form>
      <p className="page-desc" style={{ marginTop: "1rem", marginBottom: 0 }}>
        No account? <Link href="/register">Register</Link>
      </p>
    </main>
  );
}
