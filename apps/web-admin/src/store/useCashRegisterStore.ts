import { create } from 'zustand'
import type { CashRegister, CashRegisterWithRelations, PaymentType } from '../../../../packages/types/models'

const API_URL = "http://localhost:4000";

interface CashRegisterState {
    cashRegisters: (CashRegister | CashRegisterWithRelations)[]
    fetchCashRegisters: (date?: string) => Promise<void>
    addCashRegister: (data: {
        registerDate?: string
        tableId: number
        price: number
        paymentType?: PaymentType
        notes?: string | null
        photoIds?: number[]
    }) => Promise<CashRegisterWithRelations>
    updateCashRegister: (id: number, data: {
        registerDate?: string
        tableId?: number
        price?: number
        paymentType?: PaymentType
        notes?: string | null
    }) => Promise<CashRegisterWithRelations>
    closeDay: (date?: string) => Promise<{ message: string; date: string; affectedRecords: number }>
    deleteCashRegister: (id: number) => Promise<void>
    getCashRegisterById: (id: number) => (CashRegister | CashRegisterWithRelations) | undefined
}

export const useCashRegisterStore = create<CashRegisterState>((set, get) => ({
    cashRegisters: [],
    
    fetchCashRegisters: async (date?: string) => {
        try {
            const url = date 
                ? `${API_URL}/api/cash-registers?date=${date}`
                : `${API_URL}/api/cash-registers`;
            
            const res = await fetch(url, {
                method: 'GET',
                credentials: 'include',
            });
            
            if (!res.ok) {
                throw new Error('Cash registers could not be fetched');
            }
            
            const data = await res.json();
            set({ cashRegisters: data });
        } catch (error) {
            console.error('Error fetching cash registers:', error);
            throw error;
        }
    },
    
    addCashRegister: async (data) => {
        try {
            const res = await fetch(`${API_URL}/api/cash-registers`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(data),
            });
            
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || 'Failed to create cash register');
            }
            
            const cashRegister = await res.json();
            
            // Store'a ekle
            set((state) => ({
                cashRegisters: [cashRegister, ...state.cashRegisters],
            }));
            
            return cashRegister;
        } catch (error) {
            console.error('Error adding cash register:', error);
            throw error;
        }
    },
    
    updateCashRegister: async (id, data) => {
        try {
            const res = await fetch(`${API_URL}/api/cash-registers/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(data),
            });
            
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || 'Failed to update cash register');
            }
            
            const updated = await res.json();
            
            // Store'u güncelle
            set((state) => ({
                cashRegisters: state.cashRegisters.map((cr) => 
                    cr.id === id ? updated : cr
                ),
            }));
            
            return updated;
        } catch (error) {
            console.error('Error updating cash register:', error);
            throw error;
        }
    },
    
    closeDay: async (date) => {
        try {
            const res = await fetch(`${API_URL}/api/cash-registers/day-close`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({ date }),
            });
            
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || 'Failed to close day');
            }
            
            const result = await res.json();
            
            // Store'u yenile
            const today = date || new Date().toISOString().split('T')[0];
            await get().fetchCashRegisters(today);
            
            return result;
        } catch (error) {
            console.error('Error closing day:', error);
            throw error;
        }
    },
    
    deleteCashRegister: async (id) => {
        try {
            const res = await fetch(`${API_URL}/api/cash-registers/${id}`, {
                method: 'DELETE',
                credentials: 'include',
            });
            
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || 'Failed to delete cash register');
            }
            
            // Store'dan kaldır
            set((state) => ({
                cashRegisters: state.cashRegisters.filter((cr) => cr.id !== id),
            }));
        } catch (error) {
            console.error('Error deleting cash register:', error);
            throw error;
        }
    },
    
    getCashRegisterById: (id: number) => {
        return get().cashRegisters.find((cr) => cr.id === id);
    },
}));

