import api from './api'
import type { Cart, CartCreateInput, CartItem, CartItemCreateInput, CartItemUpdateInput } from '../types/api'

export const cartService = {
  getByCustomer: (customerId: number) =>
    api.get<Cart>(`/carts/customer/${customerId}`),

  create: (data: CartCreateInput) =>
    api.post<Cart>('/carts', data),

  delete: (id: number) =>
    api.delete<void>(`/carts/${id}`),

  getItems: (cartId: number) =>
    api.get<CartItem[]>(`/cart-items/cart/${cartId}`),

  addItem: (data: CartItemCreateInput) =>
    api.post<CartItem>('/cart-items', data),

  updateItem: (id: number, data: CartItemUpdateInput) =>
    api.put<CartItem>(`/cart-items/${id}`, data),

  removeItem: (id: number) =>
    api.delete<void>(`/cart-items/${id}`),
}
