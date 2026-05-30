import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../contexts'
import { productsService } from '../services/products.service'
import type { Product } from '../types/api'

interface ItemWithProduct {
  id: number
  productId: number
  quantity: number
  product?: Product
}

export default function CartPage() {
  const { items, loading, updateQuantity, removeItem } = useCart()
  const [products, setProducts] = useState<Record<number, Product>>({})
  const [loadingProducts, setLoadingProducts] = useState(true)

  useEffect(() => {
    if (items.length === 0) {
      setLoadingProducts(false)
      return
    }

    let cancelled = false

    async function fetchProducts() {
      const map: Record<number, Product> = {}
      try {
        const results = await Promise.allSettled(
          items.map(item => productsService.getById(item.productId))
        )
        results.forEach((result, i) => {
          if (result.status === 'fulfilled') {
            map[items[i].productId] = result.value.data
          }
        })
      } catch {
        // ignore
      }
      if (!cancelled) {
        setProducts(map)
        setLoadingProducts(false)
      }
    }

    fetchProducts()
    return () => { cancelled = true }
  }, [items])

  const itemsWithProduct: ItemWithProduct[] = items.map(item => ({
    ...item,
    product: products[item.productId],
  }))

  const subtotal = itemsWithProduct.reduce(
    (sum, item) => sum + (item.product ? Number(item.product.price) * item.quantity : 0),
    0
  )

  if (loading || loadingProducts) {
    return <section className="page"><div className="page-loader">Cargando carrito...</div></section>
  }

  if (items.length === 0) {
    return (
      <section className="page cart-page">
        <div className="cart-empty">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <h2>Tu carrito está vacío</h2>
          <p>Agregá productos desde la tienda para empezar a comprar</p>
          <Link to="/products" className="btn-primary">Ver productos</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="page cart-page">
      <div className="cart-header">
        <h1>Carrito de Compras</h1>
        <span className="cart-count">{items.length} {items.length === 1 ? 'producto' : 'productos'}</span>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {itemsWithProduct.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                {item.product?.imageUrl ? (
                  <img src={item.product.imageUrl} alt={item.product.name} />
                ) : (
                  <div className="cart-item-placeholder" />
                )}
              </div>
              <div className="cart-item-info">
                <Link to={`/products/${item.productId}`} className="cart-item-name">
                  {item.product?.name ?? `Producto #${item.productId}`}
                </Link>
                {item.product && (
                  <span className="cart-item-price">${Number(item.product.price).toFixed(2)}</span>
                )}
              </div>
              <div className="cart-item-actions">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Reducir">−</button>
                <span className="cart-quantity">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Aumentar">+</button>
              </div>
              {item.product && (
                <div className="cart-item-subtotal">
                  ${(Number(item.product.price) * item.quantity).toFixed(2)}
                </div>
              )}
              <button className="cart-item-remove" onClick={() => removeItem(item.id)} aria-label="Eliminar">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Resumen</h3>
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="cart-summary-row cart-summary-total">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn-primary cart-checkout-btn">
            Proceder al pago
          </Link>
          <Link to="/products" className="cart-continue">Seguir comprando</Link>
        </div>
      </div>
    </section>
  )
}
