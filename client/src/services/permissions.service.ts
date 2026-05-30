import api from './api'
import type { Permission, PermissionCreateInput, PermissionUpdateInput } from '../types/api'

export const permissionsService = {
  getAll: () =>
    api.get<Permission[]>('/permissions'),

  getById: (id: number) =>
    api.get<Permission>(`/permissions/${id}`),

  create: (data: PermissionCreateInput) =>
    api.post<Permission>('/permissions', data),

  update: (id: number, data: PermissionUpdateInput) =>
    api.put<Permission>(`/permissions/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/permissions/${id}`),
}
