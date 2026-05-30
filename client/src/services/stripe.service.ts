import api from './api'

export const stripeService = {
  getConfig: () =>
    api.get<{ publishableKey: string }>('/stripe/config'),

  createCheckoutSession: (orderId: number) =>
    api.post<{ sessionId: string; url: string }>('/stripe/create-checkout-session', { orderId }),

  confirmPayment: (sessionId: string) =>
    api.post<{ confirmed: boolean; orderId: number }>('/stripe/confirm-payment', { sessionId }),
}
