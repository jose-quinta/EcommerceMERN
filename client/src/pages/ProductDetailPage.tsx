import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { productsService } from '../services'
import { useAuth, useCart } from '../contexts'
import type { Product } from '../types/api'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { isAuthenticated } = useAuth()
  const { addItem } = useCart()

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function fetch() {
      try {
        const { data } = await productsService.getById(Number(id))
        if (!cancelled) setProduct(data)
      } catch {
        if (!cancelled) setError('Producto no encontrado')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    if (id) fetch()
    return () => { cancelled = true }
  }, [id])

  const handleAdd = async () => {
    if (!product) return
    await addItem(product.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) return <div className="page status-msg">Cargando producto...</div>
  if (error || !product) return (
    <div className="page status-msg error">
      <p>{error || 'Producto no encontrado'}</p>
      <Link to="/">Volver a la tienda</Link>
    </div>
  )

  return (
    <section className="page product-detail">
      <Link to="/" className="back-link">&larr; Volver a productos</Link>

      <div className="product-detail-grid">
        <div className="product-detail-image">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} />
          ) : (
            <div className="no-image">Sin imagen</div>
          )}
        </div>

        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <p className="product-price">${Number(product.price).toFixed(2)}</p>

          {product.description && <p className="product-description">{product.description}</p>}

          <ul className="product-meta">
            <li><strong>SKU:</strong> {product.sku || 'N/A'}</li>
            <li><strong>Stock:</strong> {product.stock}</li>
            <li className={product.stock > 0 ? 'in-stock' : 'out-of-stock'}>
              {product.stock > 0 ? 'Disponible' : 'Agotado'}
            </li>
          </ul>

          {isAuthenticated && (
            <button onClick={handleAdd} disabled={product.stock === 0} className="btn-add-cart">
              {added ? '✓ Agregado' : 'Agregar al carrito'}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
