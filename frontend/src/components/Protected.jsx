import { Navigate } from "react-router-dom";
import Shell from "./Shell";
export default function Protected({
  children,
  onLogout
}) {
  return localStorage.getItem("electrohub-auth") === "true" ? <Shell onLogout={onLogout}>{children}</Shell> : <Navigate to="/login" replace />;
}
