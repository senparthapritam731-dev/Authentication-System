import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Login({ users, currentUser, onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || "/profile";

  const [email, setEmail] = useState(users[0]?.email || "");
  const [password, setPassword] = useState(users[0]?.password || "");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const matchedUser = users.find(
      (u) => u.email.trim().toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (!matchedUser) {
      setError("Invalid email or password. Try the demo account or register a new user.");
      return;
    }

    setError("");
    onLogin(matchedUser);
    navigate(redirectTarget, { replace: true });
  };

  return (
    <div className="page-wrap">
      <div className="glass-card" style={{ maxWidth: "480px", margin: "0 auto" }}>
        <h1 style={{ marginTop: 0 }}>Sign In</h1>
        <p style={{ color: "#94a3b8", fontSize: "0.92rem" }}>
          Demo credentials: <strong>demo@authguard.dev</strong> / <strong>Pass123!</strong>
        </p>

        {currentUser && (
          <div style={{ marginBottom: "1rem", padding: "0.75rem 1rem", borderRadius: "10px", background: "rgba(34, 197, 94, 0.14)", border: "1px solid rgba(34, 197, 94, 0.3)", color: "#86efac" }}>
            Already signed in as <strong>{currentUser.name}</strong>.{" "}
            <Link to="/profile">Go to Profile</Link>
          </div>
        )}

        {error && (
          <div style={{ marginBottom: "1rem", padding: "0.75rem 1rem", borderRadius: "10px", background: "rgba(239, 68, 68, 0.16)", border: "1px solid rgba(239, 68, 68, 0.35)", color: "#fca5a5" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.95rem" }}>
          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span>Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </label>

          <button type="submit">Sign In</button>
        </form>

        <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: 0, marginTop: "1.1rem" }}>
          Need an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}
