import type { User } from "@/entities/user";
import axios from "axios";

export const fetchCheckUser = async (): Promise<User> => {
  const res = await axios.get<User>("/api/me", { withCredentials: true });
  return res.data;
}
