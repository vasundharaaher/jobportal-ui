import { Navigate } from "react-router-dom";
import {
  getStoredAccessToken,
  getStoredUser,
  normalizeRole,
} from "../services/authSession";

function RoleRoute({ role, children }) {
  const token = getStoredAccessToken();
  const user = getStoredUser();

  if (!token || !user) {
    return <Navigate to="/signin" replace />;
  }

  return normalizeRole(user.role) === normalizeRole(role)
    ? children
    : <Navigate to="/" replace />;
}

export default RoleRoute;
