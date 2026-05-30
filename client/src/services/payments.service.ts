import api from './api'
import type { Payment, PaymentCreateInput, PaymentUpdateInput } from '../types/api'

export const paymentsService = {
  getAll: () =>
    api.get<Payment[]>('/payments'),

  getById: (id: number) =>
    api.get<Payment>(`/payments/${id}`),

  getByOrder: (orderId: number) =>
    api.get<Payment[]>(`/payments/order/${orderId}`),

  create: (data: PaymentCreateInput) =>
    api.post<Payment>('/payments', data),

  update: (id: number, data: PaymentUpdateInput) =>
    api.put<Payment>(`/payments/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/payments/${id}`),
}
