import api from './api'
import type { Address, AddressCreateInput, AddressUpdateInput } from '../types/api'

export const addressesService = {
  getAll: () =>
    api.get<Address[]>('/addresses'),

  getById: (id: number) =>
    api.get<Address>(`/addresses/${id}`),

  getByCustomer: (customerId: number) =>
    api.get<Address[]>(`/addresses/customer/${customerId}`),

  create: (data: AddressCreateInput) =>
    api.post<Address>('/addresses', data),

  update: (id: number, data: AddressUpdateInput) =>
    api.put<Address>(`/addresses/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/addresses/${id}`),
}
