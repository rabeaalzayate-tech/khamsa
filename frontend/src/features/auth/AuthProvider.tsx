'use client';

import React, { createContext, useContext, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/lib/api/auth.api';
import {
  AuthContextType,
  LoginCredentials,
  RegisterCredentials,
  User,
  UserRole,
} from './auth.types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    data: user = null,
    isLoading,
    refetch,
  } = useQuery<User | null>({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      try {
        const res = await authApi.me();
        return res.data || null;
      } catch {
        return null;
      }
    },
    retry: false,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  const register = useCallback(
    async (credentials: RegisterCredentials): Promise<User | null> => {
      const res = await authApi.register(credentials);
      const nextUser = res.data?.user ?? (await authApi.me()).data ?? null;
      queryClient.setQueryData(['auth', 'me'], nextUser);
      queryClient.invalidateQueries({ queryKey: ['store', 'my-orders'] });
      return nextUser;
    },
    [queryClient],
  );

  const login = useCallback(
    async (credentials: LoginCredentials): Promise<User | null> => {
      const res = await authApi.login(credentials);
      const nextUser = res.data?.user ?? (await authApi.me()).data ?? null;
      queryClient.setQueryData(['auth', 'me'], nextUser);
      queryClient.invalidateQueries({ queryKey: ['store', 'my-orders'] });
      return nextUser;
    },
    [queryClient],
  );

  const logout = useCallback(
    async (redirectTo = '/login') => {
      try {
        await authApi.logout();
      } catch {
        // Ignore logout network errors to still clear client state
      } finally {
        queryClient.setQueryData(['auth', 'me'], null);
        queryClient.removeQueries({ queryKey: ['auth'] });
        queryClient.invalidateQueries({ queryKey: ['store', 'my-orders'] });
        router.push(redirectTo);
      }
    },
    [queryClient, router],
  );

  const refetchUser = useCallback(async () => {
    await refetch();
  }, [refetch]);

  const isAuthenticated = Boolean(user);
  const isAdmin = user?.role === UserRole.ADMIN;
  const isEditor = user?.role === UserRole.EDITOR;
  const isCustomer = user?.role === UserRole.CUSTOMER;
  const canAccessDashboard = isAdmin || isEditor;

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated,
        isAdmin,
        isEditor,
        isCustomer,
        canAccessDashboard,
        register,
        login,
        logout,
        refetchUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
