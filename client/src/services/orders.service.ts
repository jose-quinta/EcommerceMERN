import api from './api'
import type { Order, OrderCreateInput, OrderUpdateInput, OrderItem, OrderItemCreateInput, OrderItemUpdateInput } from '../types/api'

export const ordersService = {
  getAll: () =>
    api.get<Order[]>('/orders'),

  getById: (id: number) =>
    api.get<Order>(`/orders/${id}`),

  getByCustomer: (customerId: number) =>
    api.get<Order[]>(`/orders/customer/${customerId}`),

  create: (data: OrderCreateInput) =>
    api.post<Order>('/orders', data),

  update: (id: number, data: OrderUpdateInput) =>
    api.put<Order>(`/orders/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/orders/${id}`),

  getItems: (orderId: number) =>
    api.get<OrderItem[]>(`/order-items/order/${orderId}`),

  addItem: (data: OrderItemCreateInput) =>
    api.post<OrderItem>('/order-items', data),

  updateItem: (id: number, data: OrderItemUpdateInput) =>
    api.put<OrderItem>(`/order-items/${id}`, data),

  removeItem: (id: number) =>
    api.delete<void>(`/order-items/${id}`),
}
