import { create } from "zustand";
import http from "../api/http";

// Navigate fonksiyonu için helper
let navigateFunction: ((path: string) => void) | null = null;
export const setNavigate = (navigate: (path: string) => void) => {
  navigateFunction = navigate;
};

interface User {
  id: number;
  name: string;
  username: string;
  role: string; // Prisma Role enum string olarak gelir
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;

  login: (username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
  setUser: (user: User, token: string) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  loading: false,

  login: async (username, password) => {
    set({ loading: true });

    try {
      const res = await http.post("/auth/login", { username, password });

      const { token, user } = res.data;

      // Axios global header
      http.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      // State + localStorage
      set({ user, token, loading: false });
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      return true;
    } catch (err: any) {
      console.error("Login error:", err);
      const errorMessage = err?.response?.data?.error || err?.message || "Login failed";
      console.error("Error details:", errorMessage);
      set({ loading: false });
      alert(`Giriş hatası: ${errorMessage}`); // Kullanıcıya hata göster
      return false;
    }
  },

  logout: async () => {
    try {
      // Backend'de cookie'yi sil
      await http.post("/auth/logout");
    } catch (err) {
      console.error("Logout error:", err);
    }

    // Frontend state ve storage'ı temizle
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Authorization header'ı sil
    delete http.defaults.headers.common["Authorization"];

    set({ user: null, token: null });
    
    // Login sayfasına yönlendir
    if (navigateFunction) {
      navigateFunction("/login");
    } else {
      // Fallback: window.location kullan
      window.location.href = "/login";
    }
  },

  hydrate: async () => {
    // Önce localStorage'dan kontrol et
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        http.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        set({ token, user });
        return;
      } catch (err) {
        console.error("Error parsing user from localStorage:", err);
      }
    }

    // localStorage'da yoksa cookie'den backend'e istek at
    try {
      const res = await http.get("/auth/me");
      const user = res.data;
      
      // Cookie'den gelen token'ı kullan (cookie httpOnly olduğu için
      // localStorage'a token kaydetmeyiz, sadece user kaydederiz)
      set({ user, token: null }); // token cookie'de, state'te null kalabilir
      localStorage.setItem("user", JSON.stringify(user));
    } catch (err) {
      // Cookie'de token yok veya geçersiz, state'i temizle
      console.error("Hydrate error:", err);
      set({ user: null, token: null });
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      delete http.defaults.headers.common["Authorization"];
    }
  },

  setUser: (user, token) => {
    http.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    set({ user, token });

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  },
}));
