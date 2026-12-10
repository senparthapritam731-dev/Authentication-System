import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ currentUser, children }) {
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}
