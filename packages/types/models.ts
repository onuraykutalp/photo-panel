// Prisma modelleriyle eşleşen TypeScript interface'leri
// Bu tipler hem backend hem frontend'de kullanılabilir

export const Role = {
  ADMIN: "ADMIN",
  PHOTOGRAPHER: "PHOTOGRAPHER",
  SALESMAN: "SALESMAN",
  PRINTER: "PRINTER",
  CLIENT: "CLIENT",
} as const;
export type Role = (typeof Role)[keyof typeof Role];

export interface User {
  id: number;
  name: string;
  username: string;
  role: Role;
  createdAt: Date | string;
}

export interface Table {
  id: number;
  code: string;
  description: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Photo {
  id: number;
  tableId: number;
  fileName: string;
  filePath: string;
  fileSize: number | null;
  mimeType: string | null;
  width: number | null;
  height: number | null;
  createdAt: Date | string;
}

export interface PrintedPhoto {
  id: number;
  photoId: number;
  tableId: number;
  printedAt: Date | string;
  printedBy: number | null;
  quantity: number;
  notes: string | null;
}

export interface SoldPhoto {
  id: number;
  photoId: number;
  tableId: number;
  cashRegisterId: number;
  soldAt: Date | string;
  soldBy: number | null;
  quantity: number;
  unitPrice: number; // Decimal olarak number olarak temsil edilir
  totalPrice: number;
  notes: string | null;
}

export interface CashRegister {
  id: number;
  date: Date | string;
  openedAt: Date | string;
  closedAt: Date | string | null;
  openedBy: number;
  closedBy: number | null;
  initialBalance: number;
  totalSales: number;
  totalCash: number;
  totalCard: number;
  closingBalance: number | null;
  notes: string | null;
  isClosed: boolean;
}

// İlişkili (nested) tipler
export interface PhotoWithTable extends Photo {
  table: Table;
}

export interface PhotoWithRelations extends Photo {
  table: Table;
  printedPhotos?: PrintedPhoto[];
  soldPhotos?: SoldPhoto[];
}

export interface PrintedPhotoWithRelations extends PrintedPhoto {
  photo: Photo;
  table: Table;
  printer?: User | null;
}

export interface SoldPhotoWithRelations extends SoldPhoto {
  photo: Photo;
  table: Table;
  cashRegister: CashRegister;
  salesman?: User | null;
}

export interface CashRegisterWithRelations extends CashRegister {
  soldPhotos?: SoldPhotoWithRelations[];
  opener: User;
  closer?: User | null;
}

export interface TableWithPhotos extends Table {
  photos: Photo[];
}

export interface TableWithRelations extends Table {
  photos: Photo[];
  printedPhotos: PrintedPhoto[];
  soldPhotos: SoldPhoto[];
}

