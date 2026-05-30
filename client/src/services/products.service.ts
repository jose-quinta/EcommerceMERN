import api from './api'
import type { Product, ProductCreateInput, ProductUpdateInput } from '../types/api'

export const productsService = {
  getAll: () =>
    api.get<Product[]>('/products'),

  getById: (id: number) =>
    api.get<Product>(`/products/${id}`),

  getBySubCategory: (subCategoryId: number) =>
    api.get<Product[]>(`/products/by-subcategory/${subCategoryId}`),

  create: (data: ProductCreateInput) =>
    api.post<Product>('/products', data),

  update: (id: number, data: ProductUpdateInput) =>
    api.put<Product>(`/products/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/products/${id}`),
}
