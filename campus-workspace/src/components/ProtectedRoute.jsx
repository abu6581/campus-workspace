import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute() {
  const { loading, canAccessWorkspace } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="py-20 text-center text-muted-foreground">Checking your session…</p>;
  }

  if (!canAccessWorkspace) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
