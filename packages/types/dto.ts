// API Request/Response DTO'ları (Data Transfer Objects)

import { Role } from "./models";

// ============ USER DTOs ============
export interface CreateUserDTO {
  name: string;
  username: string;
  password: string;
  role: Role;
}

export interface UpdateUserDTO {
  name?: string;
  username?: string;
  password?: string;
  role?: Role;
}

export interface UserResponse {
  id: number;
  name: string;
  username: string;
  role: Role;
  createdAt: string;
}

// ============ TABLE DTOs ============
export interface CreateTableDTO {
  code: string;
  description?: string;
}

export interface UpdateTableDTO {
  code?: string;
  description?: string;
}

export interface TableResponse {
  id: number;
  code: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

// ============ PHOTO DTOs ============
export interface CreatePhotoDTO {
  tableId: number;
  fileName: string;
  filePath: string;
  fileSize?: number;
  mimeType?: string;
  width?: number;
  height?: number;
}

export interface UpdatePhotoDTO {
  tableId?: number;
  fileName?: string;
  filePath?: string;
  fileSize?: number;
  mimeType?: string;
  width?: number;
  height?: number;
}

export interface PhotoResponse {
  id: number;
  tableId: number;
  fileName: string;
  filePath: string;
  fileSize: number | null;
  mimeType: string | null;
  width: number | null;
  height: number | null;
  createdAt: string;
}

// ============ PRINTED PHOTO DTOs ============
export interface CreatePrintedPhotoDTO {
  photoId: number;
  tableId: number;
  printedBy?: number;
  quantity?: number;
  notes?: string;
}

export interface UpdatePrintedPhotoDTO {
  photoId?: number;
  tableId?: number;
  printedBy?: number;
  quantity?: number;
  notes?: string;
}

export interface PrintedPhotoResponse {
  id: number;
  photoId: number;
  tableId: number;
  printedAt: string;
  printedBy: number | null;
  quantity: number;
  notes: string | null;
}

// ============ SOLD PHOTO DTOs ============
export interface CreateSoldPhotoDTO {
  photoId: number;
  tableId: number;
  cashRegisterId: number;
  soldBy?: number;
  quantity?: number;
  unitPrice: number;
  totalPrice: number;
  notes?: string;
}

export interface UpdateSoldPhotoDTO {
  photoId?: number;
  tableId?: number;
  cashRegisterId?: number;
  soldBy?: number;
  quantity?: number;
  unitPrice?: number;
  totalPrice?: number;
  notes?: string;
}

export interface SoldPhotoResponse {
  id: number;
  photoId: number;
  tableId: number;
  cashRegisterId: number;
  soldAt: string;
  soldBy: number | null;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  notes: string | null;
}

// ============ CASH REGISTER DTOs ============
export interface CreateCashRegisterDTO {
  openedBy: number;
  initialBalance?: number;
  notes?: string;
}

export interface UpdateCashRegisterDTO {
  closedBy?: number;
  totalSales?: number;
  totalCash?: number;
  totalCard?: number;
  closingBalance?: number;
  notes?: string;
  isClosed?: boolean;
}

export interface CloseCashRegisterDTO {
  closedBy: number;
  totalCash: number;
  totalCard: number;
  notes?: string;
}

export interface CashRegisterResponse {
  id: number;
  date: string;
  openedAt: string;
  closedAt: string | null;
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

