import { create } from "zustand";
import axios from "axios";
import type { Table } from "../../../../packages/types/models";

interface TableStoreState {
    tables: Table[];
    loading: boolean;
    error: string | null;
    fetchTables: () => Promise<void>;
    createTable: (data: Omit<Table, "id" | "createdAt">) => Promise<Table | null>;
    updateTable: (id: number, data: Partial<Omit<Table, "id" | "createdAt">>) => Promise<Table | null>;
    deleteTable: (id: number) => Promise<boolean>;
}

export const useTableStore = create<TableStoreState>((set, get) => ({
    tables: [],
    loading: false,
    error: null,
    fetchTables: async () => {
        set({ loading: true, error: null });
        try {
            const res = await axios.get<Table[]>("/api/tables", { withCredentials: true });
            set({ tables: res.data, loading: false });
        } catch (err: any) {
            set({
                loading: false,
                error: err?.response?.data?.error || "Tablolar alınamadı"
            });
        }
    },
    createTable: async (data) => {
        set({ loading: true, error: null });
        try {
            const res = await axios.post<Table>("/api/tables", data, { withCredentials: true });
            set((state) => ({
                tables: [res.data, ...(state.tables || [])],
                loading: false,
            }));
            return res.data;
        } catch (err: any) {
            set({
                loading: false,
                error: err?.response?.data?.error || "Tablo oluşturulamadı"
            });
            return null;
        }
    },
    updateTable: async (id, data) => {
        set({ loading: true, error: null });
        try {
            const res = await axios.put<Table>(`/api/tables/${id}`, data, { withCredentials: true });
            set((state) => ({
                tables: state.tables.map((table) =>
                    table.id === id ? res.data : table
                ),
                loading: false,
            }));
            return res.data;
        }
        catch (err: any) {
            set({
                loading: false,
                error: err?.response?.data?.error || "Tablo güncellenemedi"
            });
            return null;
        }
    },
    deleteTable: async (id) => {
        set({ loading: true, error: null });
        try {
            await axios.delete(`/api/tables/${id}`, { withCredentials: true });
            set((state) => ({
                tables: state.tables.filter((table) => table.id !== id),
                loading: false,
            }));
            return true;
        }
        catch (err: any) {
            set({
                loading: false,
                error: err?.response?.data?.error || "Tablo silinemedi"
            });
            return false;
        }
    },
}));