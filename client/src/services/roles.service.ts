import api from './api'
import type { Role, Permission, RoleCreateInput, RoleUpdateInput } from '../types/api'

export const rolesService = {
  getAll: () =>
    api.get<Role[]>('/roles'),

  getById: (id: number) =>
    api.get<Role>(`/roles/${id}`),

  create: (data: RoleCreateInput) =>
    api.post<Role>('/roles', data),

  update: (id: number, data: RoleUpdateInput) =>
    api.put<Role>(`/roles/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/roles/${id}`),

  getPermissions: (id: number) =>
    api.get<Permission[]>(`/roles/${id}/permissions`),

  setPermissions: (id: number, permissionIds: number[]) =>
    api.put<void>(`/roles/${id}/permissions`, { permissionIds }),
}
