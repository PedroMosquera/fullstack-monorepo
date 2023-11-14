import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

export default function RequireAuth({ children }: { children: ReactNode }) {
  // TODO: replace once the api has a real login endpoint
  if (!localStorage.getItem("admin")) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
