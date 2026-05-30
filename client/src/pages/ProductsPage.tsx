import { useState, useEffect } from 'react'
import { productsService } from '../services'
import type { Product } from '../types/api'
import ProductGrid from '../components/ProductGrid'

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    let cancelled = false

    async function fetch() {
      try {
        const { data } = await productsService.getAll()
        if (!cancelled) setProducts(Array.isArray(data) ? data : [])
      } catch {
        if (!cancelled) setError('Error al cargar productos')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetch()
    return () => { cancelled = true }
  }, [])

  const filtered = search
    ? products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    : products

  return (
    <section className="page products-page">
      <h1>Productos</h1>

      <input
        type="text"
        placeholder="Buscar productos..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="search-input"
      />

      <ProductGrid products={filtered} loading={loading} error={error} />
    </section>
  )
}
