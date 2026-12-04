import { User, UserRole } from '@/types/api';

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isEditor: boolean;
  isCustomer: boolean;
  canAccessDashboard: boolean;
  register: (credentials: RegisterCredentials) => Promise<User | null>;
  login: (credentials: LoginCredentials) => Promise<User | null>;
  logout: (redirectTo?: string) => Promise<void>;
  refetchUser: () => Promise<void>;
}

export { UserRole };
export type { User };
