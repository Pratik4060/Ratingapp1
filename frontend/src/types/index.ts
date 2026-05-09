export interface User {
  id: number;
  name: string;
  email: string;
  address: string;
  role: "SYSTEM_ADMIN" | "STORE_OWNER" | "NORMAL_USER";
  rating?: number | null;
  createdAt?: string;
}

export interface Store {
  id: number;
  name: string;
  email: string;
  address: string;
  avgRating: number | null;
  userRating?: number | null;
  ownerId?: number;
  owner?: User;
  ratings?: Rating[];
}

export interface Rating {
  id: number;
  value: number;
  userId: number;
  storeId: number;
  user?: User;
  createdAt: string;
}

export interface DashboardStats {
  totalUsers: number;
  totalStores: number;
  totalRatings: number;
}

export interface OwnerDashboardData {
  hasStore: boolean;
  storeId?: number;
  storeName?: string;
  averageRating: number | null;
  totalRatings: number;
  users: {
    user: User;
    rating: number;
    submittedAt: string;
  }[];
}
