import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";

const SEED_USERS = [
  {
    id: "1",
    name: "Demo User",
    email: "demo@authguard.dev",
    role: "Student",
    password: "Pass123!",
    createdAt: "12/10/2026, 04:00:00 PM",
  },
];

export default function App() {
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem("authguard_users");
      return saved ? JSON.parse(saved) : SEED_USERS;
    } catch {
      return SEED_USERS;
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem("authguard_session");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem("authguard_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("authguard_session", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("authguard_session");
    }
  }, [currentUser]);

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleRegister = (newUser) => {
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
  };

  const handleUpdateProfile = (updatedUser) => {
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    setCurrentUser(updatedUser);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <BrowserRouter>
      <Navbar currentUser={currentUser} onLogout={handleLogout} />
      <Routes>
        <Route
          path="/"
          element={<Dashboard currentUser={currentUser} registeredUsersCount={users.length} />}
        />
        <Route
          path="/login"
          element={<Login users={users} currentUser={currentUser} onLogin={handleLogin} />}
        />
        <Route
          path="/register"
          element={<Register users={users} onRegister={handleRegister} />}
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute currentUser={currentUser}>
              <Profile
                currentUser={currentUser}
                onUpdateProfile={handleUpdateProfile}
                onLogout={handleLogout}
              />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
