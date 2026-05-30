import api from './api'
import type { SubCategory, SubCategoryCreateInput, SubCategoryUpdateInput } from '../types/api'

export const subcategoriesService = {
  getAll: () =>
    api.get<SubCategory[]>('/subcategories'),

  getById: (id: number) =>
    api.get<SubCategory>(`/subcategories/${id}`),

  getByCategory: (categoryId: number) =>
    api.get<SubCategory[]>(`/subcategories/by-category/${categoryId}`),

  create: (data: SubCategoryCreateInput) =>
    api.post<SubCategory>('/subcategories', data),

  update: (id: number, data: SubCategoryUpdateInput) =>
    api.put<SubCategory>(`/subcategories/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/subcategories/${id}`),
}
