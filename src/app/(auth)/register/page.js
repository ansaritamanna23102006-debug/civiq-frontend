import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="auth-box">
      <h1 className="page-title">Register</h1>
      <p className="page-desc">Create your Civiq account.</p>
      <form>
        <label className="field">
          <span>Name</span>
          <input type="text" name="name" placeholder="Your name" required />
        </label>
        <label className="field">
          <span>Email</span>
          <input type="email" name="email" placeholder="you@example.com" required />
        </label>
        <label className="field">
          <span>Password</span>
          <input type="password" name="password" required />
        </label>
        <button type="submit" className="btn">
          Register
        </button>
      </form>
      <p className="page-desc" style={{ marginTop: "1rem", marginBottom: 0 }}>
        Already have an account? <Link href="/login">Login</Link>
      </p>
    </main>
  );
}
