import { create } from 'zustand'
import type { PrintedPhoto } from '../../../../packages/types/models'

const API_URL = "http://localhost:4000";

interface PrintedPhotosState {
    printedPhotos: PrintedPhoto[]
    fetchPrintedPhotos: () => Promise<void>
    addPrintedPhoto: (photoId: number, quantity: number, notes?: string | null) => Promise<PrintedPhoto>
}

export const usePrintedPhotosStore = create<PrintedPhotosState>((set) => ({
    printedPhotos: [],
    
    fetchPrintedPhotos: async () => {
        try {
            const res = await fetch(`${API_URL}/api/printed-photos`, {
                method: 'GET',
                credentials: 'include',
            });
            
            if (!res.ok) {
                throw new Error('Printed photos could not be fetched');
            }
            
            const data = await res.json();
            console.log('Fetched printed photos:', data);
            set({ printedPhotos: data });
        } catch (error) {
            console.error('Error fetching printed photos:', error);
            throw error;
        }
    },
    
    addPrintedPhoto: async (photoId: number, quantity: number, notes?: string | null) => {
        try {
            const res = await fetch(`${API_URL}/api/photos/${photoId}/print`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    quantity: quantity,
                    notes: notes || null,
                }),
            });
            
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || 'Print operation failed');
            }
            
            const printedPhoto = await res.json();
            
            // Store'a ekle
            set((state) => ({
                printedPhotos: [...state.printedPhotos, printedPhoto],
            }));
            
            return printedPhoto;
        } catch (error) {
            console.error('Error adding printed photo:', error);
            throw error;
        }
    },
}));