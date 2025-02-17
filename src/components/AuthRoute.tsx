import { pb } from "@/database/db";
import { Navigate, useLocation } from "react-router";

interface AuthRouteProps {
  children: React.ReactNode;
}

export default function AuthRoute({ children }: AuthRouteProps) {
  const location = useLocation();

  if (!pb.authStore.isValid) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}