import { Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import Forbidden from "../pages/Forbidden.jsx";

export default function RoleRoute({ roles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fbf9f5] text-[#626168]">
        Loading...
      </main>
    );
  }

  if (!user || !roles.includes(user.role)) {
    return <Forbidden />;
  }

  return <Outlet />;
}
