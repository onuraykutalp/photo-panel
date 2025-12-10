import { create } from "zustand";
import axios from "axios";
// types'i merkezi yerden al (ör: packages/types/models.ts)
import type { User, Role as UserRole } from "../../../../packages/types/models";

interface UserStoreState {
  users: User[]; // typo: tusers değil, users olmalı
  loading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
  getUser: (id: number) => Promise<User | null>;
  createUser: (data: Omit<User, "id" | "createdAt"> & { password: string }) => Promise<User | null>;
  updateUser: (
    id: number,
    data: Partial<Omit<User, "id" | "createdAt">> & { password?: string }
  ) => Promise<User | null>;
  deleteUser: (id: number) => Promise<boolean>;
}

// Zustand store
export const useUserStore = create<UserStoreState>((set, get) => ({
  users: [],
  loading: false,
  error: null,

  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get<User[]>("/api/users", { withCredentials: true });
      set({ users: res.data, loading: false });
    } catch (err: any) {
      set({
        loading: false,
        error: err?.response?.data?.error || "Kullanıcılar alınamadı"
      });
    }
  },

  getUser: async (id: number) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get<User>(`/api/users/${id}`, { withCredentials: true });
      set({ loading: false });
      return res.data;
    } catch (err: any) {
      set({
        loading: false,
        error: err?.response?.data?.error || "Kullanıcı bulunamadı"
      });
      return null;
    }
  },

  createUser: async (data) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.post<User>("/api/users", data, { withCredentials: true });
      set((state) => ({
        users: [res.data, ...(state.users || [])], // state.users null olabilir ihtimaline karşı
        loading: false,
      }));
      return res.data;
    } catch (err: any) {
      set({
        loading: false,
        error: err?.response?.data?.error || "Kullanıcı oluşturulamadı"
      });
      return null;
    }
  },

  updateUser: async (id, data) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.put<User>(`/api/users/${id}`, data, { withCredentials: true });
      set((state) => ({
        users: (state.users || []).map((u) => (u.id === id ? res.data : u)),
        loading: false,
      }));
      return res.data;
    } catch (err: any) {
      set({
        loading: false,
        error: err?.response?.data?.error || "Kullanıcı güncellenemedi"
      });
      return null;
    }
  },

  deleteUser: async (id) => {
    set({ loading: true, error: null });
    try {
      await axios.delete(`/api/users/${id}`, { withCredentials: true });
      set((state) => ({
        users: (state.users || []).filter((u) => u.id !== id),
        loading: false,
      }));
      return true;
    } catch (err: any) {
      set({
        loading: false,
        error: err?.response?.data?.error || "Kullanıcı silinemedi"
      });
      return false;
    }
  },
}));
