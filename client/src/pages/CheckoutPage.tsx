import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth, useCart } from '../contexts'
import { customersService } from '../services/customers.service'
import { ordersService } from '../services/orders.service'
import { productsService } from '../services/products.service'
import { stripeService } from '../services/stripe.service'
import type { Product, Customer } from '../types/api'

interface CartItemData {
  id: number
  productId: number
  quantity: number
  product?: Product
}

export default function CheckoutPage() {
  const { user } = useAuth()
  const { items, loading: cartLoading, itemCount } = useCart()
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [products, setProducts] = useState<Record<number, Product>>({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user || cartLoading) return

    let cancelled = false

    const currentUser = user

    async function load() {
      try {
        const { data: cust } = await customersService.getByUser(currentUser.id)
        if (!cancelled) setCustomer(cust)

        const map: Record<number, Product> = {}
        await Promise.allSettled(
          items.map(item =>
            productsService.getById(item.productId).then(r => { map[item.productId] = r.data })
          )
        )
        if (!cancelled) setProducts(map)
      } catch {
        if (!cancelled) setError('Error al cargar datos')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [user, cartLoading, items])

  const itemsWithProduct: CartItemData[] = items.map(item => ({
    ...item,
    product: products[item.productId],
  }))

  const subtotal = itemsWithProduct.reduce(
    (sum, item) => sum + (item.product ? Number(item.product.price) * item.quantity : 0), 0
  )

  const { clearCart } = useCart()

  const handlePay = async () => {
    if (!customer) return
    setSubmitting(true)
    setError('')

    try {
      const { data: order } = await ordersService.create({
        customerId: customer.id,
        status: 'pending',
        totalAmount: subtotal,
      })

      if (items.length > 0) {
        await Promise.all(
          itemsWithProduct.map(item =>
            ordersService.addItem({
              orderId: order.id,
              productId: item.productId,
              quantity: item.quantity,
              price: item.product ? Number(item.product.price) : 0,
            })
          )
        )
      }

      await clearCart()

      const { data: session } = await stripeService.createCheckoutSession(order.id)
      window.location.href = session.url
    } catch {
      setError('Error al procesar el pago. Intenta de nuevo.')
      setSubmitting(false)
    }
  }

  if (loading || cartLoading) {
    return <section className="page"><div className="page-loader">Preparando checkout...</div></section>
  }

  if (!customer) {
    return (
      <section className="page">
        <h1>Completa tu perfil</h1>
        <p>Necesitás tener un perfil completo antes de comprar.</p>
        <Link to="/profile" className="btn-primary">Ir a mi perfil</Link>
      </section>
    )
  }

  if (items.length === 0) {
    return (
      <section className="page">
        <h1>Carrito vacío</h1>
        <p>No tenés productos en tu carrito.</p>
        <Link to="/products" className="btn-primary">Ver productos</Link>
      </section>
    )
  }

  return (
    <section className="page checkout-page">
      <h1>Checkout</h1>
      {error && <p className="error-message">{error}</p>}

      <div className="checkout-layout">
        <div className="checkout-section">
          <div className="admin-card">
            <h2>Datos de envío</h2>
            <p><strong>{customer.name} {customer.lastName}</strong></p>
            {customer.phone && <p>Tel: {customer.phone}</p>}
            <Link to="/profile" style={{ fontSize: '0.9rem' }}>Editar perfil</Link>
          </div>

          <div className="admin-card">
            <h2>Productos ({itemCount})</h2>
            <div className="checkout-items">
              {itemsWithProduct.map(item => (
                <div key={item.id} className="checkout-item">
                  <span className="checkout-item-name">
                    {item.product?.name ?? `Producto #${item.productId}`}
                  </span>
                  <span className="checkout-item-qty">x{item.quantity}</span>
                  <span className="checkout-item-price">
                    ${(item.product ? Number(item.product.price) * item.quantity : 0).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="checkout-summary">
          <h3>Resumen</h3>
          <div className="checkout-summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="checkout-summary-row">
            <span>Envío</span>
            <span className="checkout-free">Gratis</span>
          </div>
          <div className="checkout-summary-total">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <button
            className="btn-primary checkout-pay-btn"
            onClick={handlePay}
            disabled={submitting}
          >
            {submitting ? 'Procesando...' : `Pagar $${subtotal.toFixed(2)} con Stripe`}
          </button>
          <p className="checkout-secure">
            Pago seguro procesado por Stripe
          </p>
        </div>
      </div>
    </section>
  )
}
