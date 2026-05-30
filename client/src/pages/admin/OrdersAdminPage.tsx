import { useState, useEffect, useCallback } from 'react'
import { ordersService } from '../../services/orders.service'
import { customersService } from '../../services/customers.service'
import { productsService } from '../../services/products.service'
import type { Order, Customer, OrderItem, Product, OrderStatus } from '../../types/api'

const statuses: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

const statusLabels: Record<string, string> = {
  pending: 'Pendiente',
  processing: 'En proceso',
  shipped: 'Enviado',
  delivered: 'Entregado',
  cancelled: 'Cancelado',
}

export default function OrdersAdminPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [customersMap, setCustomersMap] = useState<Record<number, Customer>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [items, setItems] = useState<Record<number, OrderItem[]>>({})
  const [products, setProducts] = useState<Record<number, Product>>({})
  const [filterStatus, setFilterStatus] = useState<string>('')
  const [statusUpdateId, setStatusUpdateId] = useState<number | null>(null)
  const [newStatus, setNewStatus] = useState<OrderStatus>('pending')

  const load = useCallback(async () => {
    try {
      setError('')
      const [ordRes, custRes] = await Promise.all([
        ordersService.getAll(),
        customersService.getAll(),
      ])
      setOrders(ordRes.data)
      const map: Record<number, Customer> = {}
      const custArr = Array.isArray(custRes.data) ? custRes.data : []
      custArr.forEach(c => { map[c.id] = c })
      setCustomersMap(map)
    } catch {
      setError('Error al cargar pedidos')
    }
  }, [])

  useEffect(() => { load().finally(() => setLoading(false)) }, [load])

  const loadOrderItems = async (orderId: number) => {
    if (expandedId === orderId) {
      setExpandedId(null)
      return
    }

    if (items[orderId]) {
      setExpandedId(orderId)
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
      setError('Error al cargar items del pedido')
    }
  }

  const handleStatusUpdate = async () => {
    if (!statusUpdateId) return
    try {
      setError('')
      await ordersService.update(statusUpdateId, { status: newStatus })
      setStatusUpdateId(null)
      await load()
    } catch {
      setError('Error al actualizar estado')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este pedido?')) return
    try {
      setError('')
      await ordersService.delete(id)
      await load()
    } catch {
      setError('Error al eliminar pedido')
    }
  }

  const filteredOrders = filterStatus
    ? orders.filter(o => o.status === filterStatus)
    : orders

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

  if (loading) return <section className="page"><div className="page-loader">Cargando...</div></section>

  return (
    <section className="page">
      <h1>Pedidos</h1>
      {error && <p className="error-message">{error}</p>}

      <div className="admin-card">
        <div className="admin-table-filters">
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">Todos los estados</option>
            {statuses.map(s => (
              <option key={s} value={s}>{statusLabels[s]}</option>
            ))}
          </select>
          <span className="admin-table-count">{filteredOrders.length} pedido(s)</span>
        </div>
      </div>

      {statusUpdateId && (
        <div className="admin-card">
          <h2>Cambiar estado del pedido #{statusUpdateId}</h2>
          <div className="admin-form-row">
            <select value={newStatus} onChange={e => setNewStatus(e.target.value as OrderStatus)}>
              {statuses.map(s => (
                <option key={s} value={s}>{statusLabels[s]}</option>
              ))}
            </select>
            <button onClick={handleStatusUpdate}>Actualizar</button>
            <button className="btn-sm btn-secondary" onClick={() => setStatusUpdateId(null)}>Cancelar</button>
          </div>
        </div>
      )}

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Total</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => {
              const customer = customersMap[order.customerId]
              return (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>
                    {customer ? `${customer.name} ${customer.lastName}` : `Cliente #${order.customerId}`}
                    {customer?.phone && <span className="admin-cell-muted"> — {customer.phone}</span>}
                  </td>
                  <td className="admin-cell-date">
                    {new Date(order.orderDate || order.createdAt).toLocaleDateString('es-AR', {
                      year: 'numeric', month: '2-digit', day: '2-digit',
                    })}
                  </td>
                  <td>
                    <span className={`status-badge ${getStatusClass(order.status)}`}>
                      {statusLabels[order.status] || order.status}
                    </span>
                  </td>
                  <td className="admin-cell-total">${Number(order.totalAmount).toFixed(2)}</td>
                  <td className="actions">
                    <button className="btn-sm" onClick={() => loadOrderItems(order.id)}>
                      {expandedId === order.id ? 'Ocultar' : 'Items'}
                    </button>
                    <button className="btn-sm" onClick={() => { setStatusUpdateId(order.id); setNewStatus(order.status) }}>
                      Estado
                    </button>
                    <button className="btn-sm btn-secondary" onClick={() => handleDelete(order.id)}>Eliminar</button>
                  </td>
                </tr>
              )
            })}
            {filteredOrders.length === 0 && (
              <tr><td colSpan={6} className="admin-empty">No hay pedidos</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {expandedId && items[expandedId] && (
        <div className="admin-card">
          <h2>Items del pedido #{expandedId}</h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio unitario</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {items[expandedId].map(item => {
                const product = products[item.productId]
                return (
                  <tr key={item.id}>
                    <td>
                      <div className="order-item-cell">
                        {product?.imageUrl && (
                          <img src={product.imageUrl} alt="" className="order-item-thumb" />
                        )}
                        {product?.name ?? `Producto #${item.productId}`}
                      </div>
                    </td>
                    <td>${Number(item.price).toFixed(2)}</td>
                    <td>{item.quantity}</td>
                    <td className="admin-cell-total">${(Number(item.price) * item.quantity).toFixed(2)}</td>
                  </tr>
                )
              })}
              {items[expandedId].length === 0 && (
                <tr><td colSpan={4} className="admin-empty">Sin items</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
