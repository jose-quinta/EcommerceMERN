import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts'
import { customersService } from '../services/customers.service'
import { ordersService } from '../services/orders.service'
import { productsService } from '../services/products.service'
import type { Order, OrderItem, Product } from '../types/api'

const statusLabels: Record<string, string> = {
  pending: 'Pendiente',
  processing: 'En proceso',
  shipped: 'Enviado',
  delivered: 'Entregado',
  cancelled: 'Cancelado',
}

export default function OrdersPage() {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [items, setItems] = useState<Record<number, OrderItem[]>>({})
  const [products, setProducts] = useState<Record<number, Product>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) return

    let cancelled = false

    async function load() {
      try {
        const { data: customer } = await customersService.getByUser(user!.id)
        if (cancelled) return

        const { data: userOrders } = await ordersService.getByCustomer(customer.id)
        if (cancelled) return
        setOrders(Array.isArray(userOrders) ? userOrders : [])
      } catch {
        if (!cancelled) setError('Error al cargar pedidos')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [user])

  const loadOrderItems = async (orderId: number) => {
    if (items[orderId]) {
      setExpandedId(expandedId === orderId ? null : orderId)
      return
    }

    try {
      const { data: orderItems } = await ordersService.getItems(orderId)
      const arr = Array.isArray(orderItems) ? orderItems : []
      setItems(prev => ({ ...prev, [orderId]: arr }))

      const map: Record<number, Product> = {}
      await Promise.allSettled(
        arr.map(item =>
          productsService.getById(item.productId).then(r => { map[item.productId] = r.data })
        )
      )
      setProducts(prev => ({ ...prev, ...map }))
      setExpandedId(orderId)
    } catch {
      setError('Error al cargar los items del pedido')
    }
  }

  const getStatusClass = (status: string) => {
    const map: Record<string, string> = {
      pending: 'status-pending',
      processing: 'status-processing',
      shipped: 'status-shipped',
      delivered: 'status-delivered',
      cancelled: 'status-cancelled',
    }
    return map[status] || ''
  }

  if (loading) return <section className="page"><div className="page-loader">Cargando pedidos...</div></section>

  return (
    <section className="page orders-page">
      <h1>Mis Pedidos</h1>
      {error && <p className="error-message">{error}</p>}

      {orders.length === 0 && !error && (
        <div className="orders-empty">
          <p>No tenés pedidos todavía.</p>
          <Link to="/products" className="btn-primary">Ver productos</Link>
        </div>
      )}

      <div className="orders-list">
        {orders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-card-header" onClick={() => loadOrderItems(order.id)}>
              <div className="order-card-info">
                <span className="order-id">Pedido #{order.id}</span>
                <span className="order-date">
                  {new Date(order.orderDate || order.createdAt).toLocaleDateString('es-AR', {
                    year: 'numeric', month: 'long', day: 'numeric',
                  })}
                </span>
              </div>
              <div className="order-card-right">
                <span className={`order-status ${getStatusClass(order.status)}`}>
                  {statusLabels[order.status] || order.status}
                </span>
                <span className="order-total">${Number(order.totalAmount).toFixed(2)}</span>
                <span className={`order-expand ${expandedId === order.id ? 'open' : ''}`}>▼</span>
              </div>
            </div>

            {expandedId === order.id && (
              <div className="order-card-body">
                {(!items[order.id] || items[order.id].length === 0) ? (
                  <p className="order-no-items">Sin detalles</p>
                ) : (
                  <div className="order-items">
                    {items[order.id].map(item => {
                      const product = products[item.productId]
                      return (
                        <div key={item.id} className="order-item">
                          <div className="order-item-image">
                            {product?.imageUrl ? (
                              <img src={product.imageUrl} alt={product.name} />
                            ) : (
                              <div className="order-item-placeholder" />
                            )}
                          </div>
                          <div className="order-item-info">
                            <Link to={`/products/${item.productId}`} className="order-item-name">
                              {product?.name ?? `Producto #${item.productId}`}
                            </Link>
                            <span className="order-item-detail">
                              ${Number(item.price).toFixed(2)} x {item.quantity}
                            </span>
                          </div>
                          <span className="order-item-subtotal">
                            ${(Number(item.price) * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
