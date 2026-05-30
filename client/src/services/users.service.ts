import api from './api'
import type { User, UserCreateInput, UserUpdateInput } from '../types/api'

export const usersService = {
  getAll: () =>
    api.get<User[]>('/users'),

  getById: (id: number) =>
    api.get<User>(`/users/${id}`),

  create: (data: UserCreateInput) =>
    api.post<User>('/users', data),

  update: (id: number, data: UserUpdateInput) =>
    api.put<User>(`/users/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/users/${id}`),
}
