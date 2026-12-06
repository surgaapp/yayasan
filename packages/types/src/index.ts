// Shared types untuk API <-> Frontend
// Selama Prisma jadi source of truth, sebagian besar tipe direct-import dari @cahaya/database.

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginationQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface AuthUser {
  id: string;
  email?: string | null;
  phone?: string | null;
  fullName: string;
  avatarUrl?: string | null;
  roles: string[];
}
