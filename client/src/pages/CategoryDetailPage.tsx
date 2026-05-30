import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { categoriesService, subcategoriesService, productsService } from '../services'
import type { SubCategory, Product } from '../types/api'
import ProductGrid from '../components/ProductGrid'

export default function CategoryDetailPage() {
  const { id } = useParams()
  const [subcategories, setSubcategories] = useState<SubCategory[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedSub, setSelectedSub] = useState<number | null>(null)
  const [catName, setCatName] = useState('')

  useEffect(() => {
    let cancelled = false

    async function fetch() {
      try {
        const catId = Number(id)
        const { data: cat } = await categoriesService.getById(catId)
        if (!cancelled) setCatName(cat.name)

        const { data: subs } = await subcategoriesService.getByCategory(catId)
        const subsArr = Array.isArray(subs) ? subs : []
        if (!cancelled) setSubcategories(subsArr)

        const allProducts: Product[] = []
        for (const sub of subsArr) {
          const { data: items } = await productsService.getBySubCategory(sub.id)
          if (Array.isArray(items)) allProducts.push(...items)
        }
        if (!cancelled) setProducts(allProducts)
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    if (id) fetch()
    return () => { cancelled = true }
  }, [id])

  useEffect(() => {
    let cancelled = false

    async function fetchProducts() {
      if (selectedSub) {
        const { data } = await productsService.getBySubCategory(selectedSub)
        if (!cancelled) setProducts(Array.isArray(data) ? data : [])
      } else if (subcategories.length > 0) {
        const all: Product[] = []
        for (const sub of subcategories) {
          const { data } = await productsService.getBySubCategory(sub.id)
          if (Array.isArray(data)) all.push(...data)
        }
        if (!cancelled) setProducts(all)
      }
    }

    if (subcategories.length > 0 || selectedSub) {
      fetchProducts()
    }

    return () => { cancelled = true }
  }, [selectedSub, subcategories])

  if (loading) return <div className="page status-msg">Cargando...</div>

  return (
    <section className="page category-detail-page">
      <Link to="/categories" className="back-link">&larr; Categorías</Link>
      <h1>{catName || `Categoría #${id}`}</h1>

      {subcategories.length > 0 && (
        <div className="subcategory-tabs">
          <button
            onClick={() => setSelectedSub(null)}
            className={!selectedSub ? 'active' : ''}
          >
            Todos
          </button>
          {subcategories.map(sub => (
            <button
              key={sub.id}
              onClick={() => setSelectedSub(sub.id)}
              className={selectedSub === sub.id ? 'active' : ''}
            >
              {sub.name}
            </button>
          ))}
        </div>
      )}

      <ProductGrid products={products} />
    </section>
  )
}
