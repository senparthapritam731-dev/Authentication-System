import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register({ users, onRegister }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Student");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const exists = users.some((u) => u.email.toLowerCase() === trimmedEmail);
    if (exists) {
      setError("An account with this email already exists.");
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: trimmedEmail,
      role,
      password,
      createdAt: new Date().toLocaleString(),
    };

    setError("");
    onRegister(newUser);
    navigate("/profile");
  };

  return (
    <div className="page-wrap">
      <div className="glass-card" style={{ maxWidth: "500px", margin: "0 auto" }}>
        <h1 style={{ marginTop: 0 }}>Create Account</h1>

        {error && (
          <div style={{ marginBottom: "1rem", padding: "0.75rem 1rem", borderRadius: "10px", background: "rgba(239, 68, 68, 0.16)", border: "1px solid rgba(239, 68, 68, 0.35)", color: "#fca5a5" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.9rem" }}>
          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span>Full Name *</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </label>

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span>Email Address *</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              required
            />
          </label>

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span>Account Role</span>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="Student">Student</option>
              <option value="Developer">Developer</option>
              <option value="Admin">Admin</option>
            </select>
          </label>

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span>Password (min 6 chars) *</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span>Confirm Password *</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </label>

          <button type="submit">Register & Sign In</button>
        </form>

        <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: 0, marginTop: "1.1rem" }}>
          Already registered? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
