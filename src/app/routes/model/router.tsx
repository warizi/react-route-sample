import { createBrowserRouter } from "react-router-dom";
import MainLayout from "@/app/layout/ui/MainLayout";
import DashboardPage from "@/pages/dashboard";
import AdminPage from "@/pages/admin";
import ManagerPage from "@/pages/manager";
import UserPage from "@/pages/user";
import { ROLE, ROUTES_URL } from "@/shared/constants";
import { LoginPage, SignUpPage } from "@/pages/auth";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

export const DefaultRouter = createBrowserRouter([
  {
    path: ROUTES_URL.LOGIN,
    element: <LoginPage />,
  },
  {
    path: ROUTES_URL.SIGNUP,
    element: <SignUpPage />,
  },
  {
    path: ROUTES_URL.DASHBOARD,
    element: <MainLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
    ]
  },
  {
    path: ROUTES_URL.DASHBOARD,
    element: <ProtectedRoute />, // 인증 필요
    children: [
      {
        element: <MainLayout />, // 동일 레이아웃 사용
        children: [
          {
            element: <RoleRoute requiredRoles={[ROLE.ADMIN]} />,
            children: [{ path: ROUTES_URL.ADMIN, element: <AdminPage /> }],
          },
          {
            element: <RoleRoute requiredRoles={[ROLE.MANAGER]} />,
            children: [{ path: ROUTES_URL.MANAGER, element: <ManagerPage /> }],
          },
          {
            path: ROUTES_URL.USER,
            element: <UserPage />, // 로그인만 되어도 접근 가능
          },
        ],
      },
    ],
  },
  {
    path: ROUTES_URL.NOT_FOUND,
    element: <div>페이지를 찾을 수 없습니다.</div>,
  }
]);