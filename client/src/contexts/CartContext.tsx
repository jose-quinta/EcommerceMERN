import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from 'react'
import { cartService } from '../services/cart.service'
import { customersService } from '../services/customers.service'
import { useAuth } from './AuthContext'
import type { CartItem } from '../types/api'

interface CartContextType {
  items: CartItem[]
  loading: boolean
  itemCount: number
  addItem: (productId: number, quantity?: number) => Promise<void>
  updateQuantity: (itemId: number, quantity: number) => Promise<void>
  removeItem: (itemId: number) => Promise<void>
  clearCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [items, setItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const cartIdRef = useRef<number | null>(null)

  const getCustomerId = useCallback(async (): Promise<number> => {
    try {
      const { data: customer } = await customersService.getByUser(user!.id)
      return customer.id
    } catch {
      const { data: customer } = await customersService.create({
        userId: user!.id,
        name: user!.username,
        lastName: user!.username,
      })
      return customer.id
    }
  }, [user])

  useEffect(() => {
    if (!user) {
      setItems([])
      cartIdRef.current = null
      setLoading(false)
      return
    }

    let cancelled = false

    async function load() {
      try {
        const customerId = await getCustomerId()
        const { data: cart } = await cartService.getByCustomer(customerId)
        cartIdRef.current = cart.id
        const { data: cartItems } = await cartService.getItems(cart.id)
        if (!cancelled) setItems(Array.isArray(cartItems) ? cartItems : [])
      } catch {
        if (!cancelled) setItems([])
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [user, getCustomerId])

  const getOrCreateCartId = useCallback(async (): Promise<number> => {
    if (cartIdRef.current) return cartIdRef.current

    const customerId = await getCustomerId()
    let cart = await cartService.getByCustomer(customerId).catch(() => null)
    if (!cart) {
      cart = await cartService.create({ customerId })
    }
    cartIdRef.current = cart.data.id
    return cart.data.id
  }, [getCustomerId])

  const addItem = useCallback(async (productId: number, quantity = 1) => {
    const cartId = await getOrCreateCartId()

    const existing = items.find(i => i.productId === productId)
    if (existing) {
      const { data: updated } = await cartService.updateItem(existing.id, {
        quantity: existing.quantity + quantity,
      })
      setItems(prev => prev.map(i => i.id === existing.id ? updated : i))
    } else {
      const { data: newItem } = await cartService.addItem({ cartId, productId, quantity })
      setItems(prev => [...prev, newItem])
    }
  }, [items, getOrCreateCartId])

  const updateQuantity = useCallback(async (itemId: number, quantity: number) => {
    if (quantity <= 0) {
      await cartService.removeItem(itemId)
      setItems(prev => prev.filter(i => i.id !== itemId))
      return
    }
    const { data: updated } = await cartService.updateItem(itemId, { quantity })
    setItems(prev => prev.map(i => i.id === itemId ? updated : i))
  }, [])

  const removeItem = useCallback(async (itemId: number) => {
    await cartService.removeItem(itemId)
    setItems(prev => prev.filter(i => i.id !== itemId))
  }, [])

  const clearCart = useCallback(async () => {
    await Promise.all(items.map(i => cartService.removeItem(i.id)))
    setItems([])
  }, [items])

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, loading, itemCount, addItem, updateQuantity, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}
