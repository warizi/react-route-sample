import { useCheckUser } from "@/features/user";
import { ROUTES_URL } from "@/shared/constants";
import { Navigate, Outlet } from "react-router-dom";

interface RoleRouteProps {
  requiredRoles: string[];
}

function RoleRoute({ requiredRoles }: RoleRouteProps) {
  const { user, isLoading } = useCheckUser();

  if (isLoading) {
    return <div>Loading...</div>; // You can replace this with a loading spinner or skeleton
  }

  const hasAccess = user?.roles.some(role => requiredRoles.includes(role));

  if (!hasAccess) {
    alert("권한이 없습니다."); // Alert the user if they do not have the required role
  }

  return hasAccess ? <Outlet /> : <Navigate to={ROUTES_URL.DASHBOARD} replace />;
};

export default RoleRoute;