import { useLocation } from "react-router-dom";

export const useCurrentPath = () => {
  const location = useLocation();

  const currentPath = location.pathname;

  const isActive = (url: string) => {
    if (url === "/") {
      return currentPath === url || currentPath === "";
    }
    return currentPath.startsWith(url);
  };

  return { currentPath, isActive };
}