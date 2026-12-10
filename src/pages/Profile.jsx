import { useState } from "react";

export default function Profile({ currentUser, onUpdateProfile, onLogout }) {
  const [name, setName] = useState(currentUser.name);
  const [role, setRole] = useState(currentUser.role);
  const [savedMessage, setSavedMessage] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onUpdateProfile({ ...currentUser, name: name.trim(), role });
    setSavedMessage("Profile updated.");
  };

  return (
    <div className="page-wrap">
      <div className="glass-card" style={{ maxWidth: "560px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <h1 style={{ margin: 0 }}>Protected User Profile</h1>
          <span className="badge success">Verified Session</span>
        </div>

        <p style={{ color: "#cbd5e1", marginTop: "0.75rem" }}>
          <strong>Email:</strong> {currentUser.email}<br />
          <strong>Member Since:</strong> {currentUser.createdAt}
        </p>

        {savedMessage && (
          <div style={{ marginBottom: "1rem", padding: "0.65rem 1rem", borderRadius: "10px", background: "rgba(34, 197, 94, 0.14)", border: "1px solid rgba(34, 197, 94, 0.3)", color: "#86efac" }}>
            {savedMessage}
          </div>
        )}

        <form onSubmit={handleSave} style={{ display: "grid", gap: "0.9rem" }}>
          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span>Display Name</span>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </label>

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span>Role</span>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="Student">Student</option>
              <option value="Developer">Developer</option>
              <option value="Admin">Admin</option>
            </select>
          </label>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <button type="submit">Save Profile</button>
            <button type="button" className="secondary" onClick={onLogout}>Sign Out</button>
          </div>
        </form>
      </div>
    </div>
  );
}
