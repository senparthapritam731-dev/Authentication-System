import { Link } from "react-router-dom";

export default function Dashboard({ currentUser, registeredUsersCount }) {
  return (
    <div className="page-wrap">
      <div className="glass-card" style={{ position: "relative", overflow: "hidden", padding: "2rem" }}>
        <svg
          viewBox="0 0 400 200"
          style={{ position: "absolute", right: "-25px", top: "-15px", width: "280px", height: "160px", opacity: 0.25, pointerEvents: "none" }}
        >
          <circle cx="295" cy="70" r="75" fill="#6366f1" />
          <circle cx="220" cy="120" r="55" fill="#c084fc" />
          <rect x="260" y="25" width="85" height="85" rx="22" fill="#38bdf8" />
        </svg>

        <span className="badge" style={{ marginBottom: "0.75rem" }}>Assignment 7 • Authentication System</span>
        <h1 style={{ margin: "0.25rem 0 0.5rem", fontSize: "2rem" }}>
          {currentUser ? `Welcome back, ${currentUser.name}` : "Authentication Control Center"}
        </h1>
        <p style={{ color: "#cbd5e1", marginTop: 0 }}>
          Session Status:{" "}
          <strong style={{ color: currentUser ? "#86efac" : "#fca5a5" }}>
            {currentUser ? `Authenticated (${currentUser.role})` : "Unauthenticated — Protected routes redirect to Login"}
          </strong>
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginTop: "1.5rem" }}>
          <div className="glass-card" style={{ padding: "1.1rem" }}>
            <div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Active Session</div>
            <div style={{ fontSize: "1.4rem", fontWeight: 800, marginTop: "0.2rem" }}>
              {currentUser ? currentUser.email : "None"}
            </div>
          </div>
          <div className="glass-card" style={{ padding: "1.1rem" }}>
            <div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Registered Accounts</div>
            <div style={{ fontSize: "1.8rem", fontWeight: 800 }}>{registeredUsersCount}</div>
          </div>
          <div className="glass-card" style={{ padding: "1.1rem" }}>
            <div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Route Guard</div>
            <div style={{ fontSize: "1.4rem", fontWeight: 800, marginTop: "0.2rem" }}>
              {currentUser ? "Profile Unlocked" : "Login Required"}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
          {currentUser ? (
            <Link to="/profile"><button type="button">Open Protected Profile</button></Link>
          ) : (
            <>
              <Link to="/login"><button type="button">Sign In</button></Link>
              <Link to="/register"><button type="button" className="secondary">Create Account</button></Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
