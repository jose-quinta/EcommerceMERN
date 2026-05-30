import type { Product } from '../types/api'
import ProductCard from './ProductCard'

interface Props {
  products: Product[]
  loading?: boolean
  error?: string | null
}

export default function ProductGrid({ products, loading, error }: Props) {
  if (loading) return <div className="status-msg">Cargando productos...</div>
  if (error) return <div className="status-msg error">{error}</div>
  if (products.length === 0) return <div className="status-msg">No hay productos disponibles</div>

  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
