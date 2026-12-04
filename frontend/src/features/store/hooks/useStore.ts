'use client';

import { useQuery } from '@tanstack/react-query';
import { storeApi } from '@/lib/api/store.api';
import type { StoreProductsQueryParams } from '../store.types';

export const storeQueryKeys = {
  all: ['store'] as const,
  categories: () => [...storeQueryKeys.all, 'categories'] as const,
  category: (slug: string) => [...storeQueryKeys.all, 'category', slug] as const,
  products: (params?: StoreProductsQueryParams) =>
    [...storeQueryKeys.all, 'products', params ?? {}] as const,
  featured: (limit: number) => [...storeQueryKeys.all, 'featured', limit] as const,
  bestSellers: (limit: number) => [...storeQueryKeys.all, 'best-sellers', limit] as const,
  product: (slug: string) => [...storeQueryKeys.all, 'product', slug] as const,
  settings: () => [...storeQueryKeys.all, 'settings'] as const,
};

export function useStoreCategories() {
  return useQuery({
    queryKey: storeQueryKeys.categories(),
    queryFn: async () => {
      const res = await storeApi.getCategories();
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useStoreCategoryBySlug(slug: string) {
  return useQuery({
    queryKey: storeQueryKeys.category(slug),
    queryFn: async () => {
      const res = await storeApi.getCategoryBySlug(slug);
      return res.data;
    },
    enabled: Boolean(slug),
    staleTime: 5 * 60 * 1000,
  });
}

export function useStoreProducts(params?: StoreProductsQueryParams) {
  return useQuery({
    queryKey: storeQueryKeys.products(params),
    queryFn: async () => {
      const res = await storeApi.getProducts(params);
      return res.data;
    },
    staleTime: 60 * 1000,
  });
}

export function useFeaturedProducts(limit = 6) {
  return useQuery({
    queryKey: storeQueryKeys.featured(limit),
    queryFn: async () => {
      const res = await storeApi.getFeaturedProducts(limit);
      return res.data;
    },
    staleTime: 2 * 60 * 1000,
  });
}

export function useBestSellers(limit = 6) {
  return useQuery({
    queryKey: storeQueryKeys.bestSellers(limit),
    queryFn: async () => {
      const res = await storeApi.getBestSellers(limit);
      return res.data;
    },
    staleTime: 2 * 60 * 1000,
  });
}

export function useStoreProductBySlug(slug: string) {
  return useQuery({
    queryKey: storeQueryKeys.product(slug),
    queryFn: async () => {
      const res = await storeApi.getProductBySlug(slug);
      return res.data;
    },
    enabled: Boolean(slug),
    staleTime: 2 * 60 * 1000,
  });
}

export function useStorePublicSettings() {
  return useQuery({
    queryKey: storeQueryKeys.settings(),
    queryFn: async () => {
      const res = await storeApi.getPublicSettings();
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });
}
