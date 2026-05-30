import api from './api'
import type { Customer, CustomerCreateInput, CustomerUpdateInput } from '../types/api'

export const customersService = {
  getAll: () =>
    api.get<Customer[]>('/customers'),

  getById: (id: number) =>
    api.get<Customer>(`/customers/${id}`),

  getByUser: (userId: number) =>
    api.get<Customer>(`/customers/user/${userId}`),

  create: (data: CustomerCreateInput) =>
    api.post<Customer>('/customers', data),

  update: (id: number, data: CustomerUpdateInput) =>
    api.put<Customer>(`/customers/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/customers/${id}`),
}
