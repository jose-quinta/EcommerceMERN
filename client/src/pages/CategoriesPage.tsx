import { useState, useEffect } from 'react'
import { categoriesService } from '../services'
import type { Category } from '../types/api'
import CategoryCard from '../components/CategoryCard'

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function fetch() {
      try {
        const { data } = await categoriesService.getAll()
        if (!cancelled) setCategories(Array.isArray(data) ? data : [])
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetch()
    return () => { cancelled = true }
  }, [])

  if (loading) return <div className="page status-msg">Cargando categorías...</div>

  return (
    <section className="page categories-page">
      <h1>Categorías</h1>
      {categories.length === 0 ? (
        <p className="status-msg">No hay categorías disponibles</p>
      ) : (
        <div className="categories-grid">
          {categories.map(cat => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      )}
    </section>
  )
}
