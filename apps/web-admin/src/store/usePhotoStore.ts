import { create } from "zustand";
import type { Photo, PhotoWithRelations } from "../../../../packages/types/models";

interface PhotoState {
  photos: (Photo | PhotoWithRelations)[];
  setPhotos: (photos: (Photo | PhotoWithRelations)[]) => void;
  addPhoto: (photo: Photo | PhotoWithRelations) => void;
  updatePhoto: (photo: Photo | PhotoWithRelations) => void;
  deletePhoto: (id: number) => void;
  // Liste getirme fonksiyonu yok, tüm fotoğraflar doğrudan photos dizisinden alınacak
  getPhotoById: (id: number) => (Photo | PhotoWithRelations) | undefined;
  getPhotosByTableId: (tableId: number) => (Photo | PhotoWithRelations)[]; // Aynı masada birden fazla fotoğraf olabilir!
}

export const usePhotoStore = create<PhotoState>((set, get) => ({
  photos: [],
  setPhotos: (photos: Photo[]) => set({ photos }),
  addPhoto: (photo: Photo) =>
    set((state) => ({
      photos: [...state.photos, photo],
    })),
  updatePhoto: (photo: Photo) =>
    set((state) => ({
      photos: state.photos.map((p) => (p.id === photo.id ? photo : p)),
    })),
  deletePhoto: (id: number) =>
    set((state) => ({
      photos: state.photos.filter((p) => p.id !== id),
    })),
  getPhotoById: (id: number) => get().photos.find((p) => p.id === id),
  getPhotosByTableId: (tableId: number) => get().photos.filter((p) => p.tableId === tableId),
}));