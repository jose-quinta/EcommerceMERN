import api from './api'
import type { Category, CategoryCreateInput, CategoryUpdateInput } from '../types/api'

export const categoriesService = {
  getAll: () =>
    api.get<Category[]>('/categories'),

  getById: (id: number) =>
    api.get<Category>(`/categories/${id}`),

  create: (data: CategoryCreateInput) =>
    api.post<Category>('/categories', data),

  update: (id: number, data: CategoryUpdateInput) =>
    api.put<Category>(`/categories/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/categories/${id}`),
}
