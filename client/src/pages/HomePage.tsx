import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { categoriesService, productsService } from '../services'
import type { Category, Product } from '../types/api'
import ProductCard from '../components/ProductCard'

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [featured, setFeatured] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function fetch() {
      try {
        const [catRes, prodRes] = await Promise.all([
          categoriesService.getAll(),
          productsService.getAll(),
        ])

        if (!cancelled) {
          const cats = Array.isArray(catRes.data) ? catRes.data : []
          setCategories(cats.slice(0, 4))

          const prods = Array.isArray(prodRes.data) ? prodRes.data : []
          setFeatured(prods.filter(p => p.status === 'active').slice(0, 8))
        }
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetch()
    return () => { cancelled = true }
  }, [])

  if (loading) return <div className="page status-msg">Cargando...</div>

  return (
    <div className="home-page">
      <section className="hero-section">
        <h1>Bienvenido a WebStore</h1>
        <p>Los mejores productos al mejor precio</p>
        <Link to="/products" className="btn-primary">Ver productos</Link>
      </section>

      {categories.length > 0 && (
        <section className="home-section">
          <div className="section-header">
            <h2>Categorías</h2>
            <Link to="/categories">Ver todas</Link>
          </div>
          <div className="categories-grid">
            {categories.map(cat => (
              <Link key={cat.id} to={`/categories/${cat.id}`} className="category-card">
                <h3>{cat.name}</h3>
                {cat.description && <p>{cat.description}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}

      {featured.length > 0 && (
        <section className="home-section">
          <div className="section-header">
            <h2>Productos Destacados</h2>
            <Link to="/products">Ver todos</Link>
          </div>
          <div className="product-grid">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
