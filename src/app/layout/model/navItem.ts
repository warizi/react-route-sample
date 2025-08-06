import { ROUTES_URL } from "@/shared/constants";

export interface NavItem {
  to: string;
  title: string;
}

export const NAV_ITEMS: NavItem[] = [
  { to: ROUTES_URL.DASHBOARD, title: "대시보드" },
  { to: ROUTES_URL.USER, title: "회원 전용" },
  { to: ROUTES_URL.MANAGER, title: "매니저 전용" },
  { to: ROUTES_URL.ADMIN, title: "관리자 전용" },
];