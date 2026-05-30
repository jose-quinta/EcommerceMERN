import { Link } from 'react-router-dom'
import { useAuth, useCart } from '../contexts'
import type { Product } from '../types/api'

interface Props {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const { isAuthenticated } = useAuth()
  const { addItem } = useCart()

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-image">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} />
        ) : (
          <div className="no-image">Sin imagen</div>
        )}
      </Link>

      <div className="product-card-body">
        <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>
        <p className="product-price">${Number(product.price).toFixed(2)}</p>
        <p className={product.stock > 0 ? 'in-stock' : 'out-of-stock'}>
          {product.stock > 0 ? `Stock: ${product.stock}` : 'Agotado'}
        </p>
        {isAuthenticated && (
          <button
            onClick={() => addItem(product.id)}
            disabled={product.stock === 0}
          >
            Agregar al carrito
          </button>
        )}
      </div>
    </article>
  )
}
