import { useAuthStore } from "../store/authStore";
import API from "./http";

export const login = async (username: string, password: string) => {
  const res = await API.post("/auth/login", { username, password });
  const token = res.data.token;

  const meRes = await API.get("/auth/me");
  const user = meRes.data;

  useAuthStore.getState().setUser(user, token);
  return user;
};
