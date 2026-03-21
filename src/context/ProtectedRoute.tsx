import { Navigate } from "react-router-dom";
import type { Props } from "../types";
import { useAuth } from "./AuthContext";

const ProtectedRoute = ({ children }: Props) => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated === null) {
    return <>Loading...</>;
  }

  if (isAuthenticated === null || !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;