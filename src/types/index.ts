export type Role = 'ADMIN' | 'USER' | 'STORE_OWNER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
  avatarUrl?: string;
}

export interface Store {
  id: string;
  ownerId: string;
  name: string;
  email: string;
  address: string;
  averageRating: number;
  totalRatings: number;
  createdAt: string;
}

export interface Rating {
  id: string;
  storeId: string;
  userId: string;
  score: number; // 1 to 5
  review?: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
