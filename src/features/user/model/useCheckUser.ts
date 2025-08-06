import { useQuery } from "@tanstack/react-query"
import { fetchCheckUser } from "../api/check-user-api"
import { ROLE } from "@/shared/constants";

export const useCheckUser = () => {
  // const { data, isLoading, isError } = useQuery({
  //   queryKey: ["checkUser"],
  //   queryFn: fetchCheckUser,
  //   retry: false,
  //   staleTime: 1000 * 60 * 5, // 5 minutes
  // });

  const isLoading = false; // Simulating loading state
  const isError = false; // Simulating error state
  const data = {
    username: "testUser",
    roles: [ROLE.MANAGER],
  }; // Simulating fetched user data
  // const data = null; // Simulating no user data

  return {
    user: data ?? null,
    isLoading,
    isError,
    isLoggedIn: !!data,
  }
}