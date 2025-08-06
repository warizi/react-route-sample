import { useCheckUser } from "@/features/user";
import { ROUTES_URL } from "@/shared/constants";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const { isLoggedIn, isLoading } = useCheckUser();

  if (isLoading) {
    return <div>Loading...</div>; // You can replace this with a loading spinner or skeleton
  }

  if (!isLoggedIn) {
    alert("로그인이 필요합니다."); // Alert the user if they are not logged in
  }

  return isLoggedIn ? <Outlet /> : <Navigate to={ROUTES_URL.LOGIN} replace />;
};

export default ProtectedRoute;
