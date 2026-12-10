import { NavLink } from "react-router-dom";

export default function Navbar({ currentUser, onLogout }) {
  const linkStyle = ({ isActive }) => ({
    textDecoration: "none",
    color: isActive ? "#ffffff" : "#cbd5e1",
    fontWeight: isActive ? 700 : 500,
    padding: "0.45rem 0.85rem",
    borderRadius: "10px",
    background: isActive ? "rgba(99, 102, 241, 0.35)" : "transparent",
    border: isActive ? "1px solid rgba(129, 140, 248, 0.45)" : "1px solid transparent",
  });

  return (
    <div className="page-wrap" style={{ paddingBottom: "0.5rem" }}>
      <nav className="glass-card" style={{ display: "flex", gap: "0.75rem", alignItems: "center", padding: "0.9rem 1.25rem", flexWrap: "wrap" }}>
        <span style={{ fontWeight: 800, fontSize: "1.1rem", marginRight: "0.5rem", background: "linear-gradient(135deg, #a5b4fc, #f0abfc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          AuthGuard
        </span>
        <NavLink to="/" style={linkStyle}>Dashboard</NavLink>
        <NavLink to="/login" style={linkStyle}>Login</NavLink>
        <NavLink to="/register" style={linkStyle}>Register</NavLink>
        <NavLink to="/profile" style={linkStyle}>Profile</NavLink>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          {currentUser ? (
            <>
              <span className="badge success">Signed in: {currentUser.name}</span>
              <button type="button" className="secondary" onClick={onLogout}>Logout</button>
            </>
          ) : (
            <span className="badge danger">Guest (Logged Out)</span>
          )}
        </div>
      </nav>
    </div>
  );
}
