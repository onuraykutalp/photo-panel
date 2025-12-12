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
  // Satış bilgileri
  isSold: boolean;
}

export interface PrintedPhoto {
  id: number;
  photoId: number;
  tableId: number;
  printedAt: Date | string;
  printedBy: number | null;
  quantity: number;
  notes: string | null;
  // Satış bilgileri
  isSold: boolean;
}

export const PaymentType = {
  Cash: "Cash",
  Credit: "Credit",
} as const;
export type PaymentType = (typeof PaymentType)[keyof typeof PaymentType];

export interface CashRegister {
  id: number;
  registerDate: Date | string;
  soldBy: number;
  tableId: number;
  price: number;
  paymentType: PaymentType;
  notes: string | null;
  isDayClosed: boolean;
}

// İlişkili (nested) tipler
export interface PhotoWithTable extends Photo {
  table: Table;
}

export interface PhotoWithRelations extends Photo {
  table: Table;
  printedPhotos?: PrintedPhoto[];
  cashRegisters?: CashRegister[];
}

export interface PrintedPhotoWithRelations extends PrintedPhoto {
  photo?: Photo;
  table?: Table;
  printer?: User | null;
}

export interface CashRegisterWithRelations extends CashRegister {
  soldPhotos?: Photo[];
  soldByUser?: User;
  table?: Table;
}

export interface TableWithPhotos extends Table {
  photos: Photo[];
}

export interface TableWithRelations extends Table {
  photos: Photo[];
  printedPhotos: PrintedPhoto[];
}

