
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ProtectedRoute() {
  const { user, authLoading } = useAuth();

  if (authLoading) {
    return (
            <div className="flex h-screen items-center justify-center bg-[var(--wa-app-bg)]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--wa-chip-active-bg)] border-t-[var(--wa-accent)]" />
      </div>
    );
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

