import api from './api'
import type { LoginInput, RegisterInput, Permission } from '../types/api'

export const authService = {
  register: (data: RegisterInput) =>
    api.post<{ id: number; username: string }>('/auth/register', data),

  login: (data: LoginInput) =>
    api.post<{ accessToken: string; refreshToken: string }>('/auth/login', data),

  refreshToken: (refreshToken: string) =>
    api.post<{ accessToken: string }>('/auth/refresh-token', { refreshToken }),

  logout: (refreshToken: string) =>
    api.post<{ message: string }>('/auth/logout', { refreshToken }),

  getMyPermissions: () =>
    api.get<Permission[]>('/auth/me/permissions'),
}
