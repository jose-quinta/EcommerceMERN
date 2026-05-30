import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { categoriesService } from '../../services/categories.service'
import { subcategoriesService } from '../../services/subcategories.service'
import { productsService } from '../../services/products.service'
import { ordersService } from '../../services/orders.service'
import { usersService } from '../../services/users.service'

interface Stats {
  categories: number
  subcategories: number
  products: number
  orders: number
  users: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      categoriesService.getAll(),
      subcategoriesService.getAll(),
      productsService.getAll(),
      ordersService.getAll(),
      usersService.getAll(),
    ])
      .then(([cat, sub, prod, ord, usr]) => {
        setStats({
          categories: cat.data.length,
          subcategories: sub.data.length,
          products: prod.data.length,
          orders: ord.data.length,
          users: usr.data.length,
        })
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <section className="page"><div className="page-loader">Cargando...</div></section>

  return (
    <section className="page">
      <h1>Panel de Administración</h1>
      <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Resumen general del sistema</p>

      <div className="stats-grid">
        <Link to="/admin/categories" className="stat-card">
          <span className="stat-number">{stats?.categories ?? 0}</span>
          <span className="stat-label">Categorías</span>
        </Link>
        <Link to="/admin/subcategories" className="stat-card">
          <span className="stat-number">{stats?.subcategories ?? 0}</span>
          <span className="stat-label">Subcategorías</span>
        </Link>
        <Link to="/admin/products" className="stat-card">
          <span className="stat-number">{stats?.products ?? 0}</span>
          <span className="stat-label">Productos</span>
        </Link>
        <Link to="/admin/orders" className="stat-card">
          <span className="stat-number">{stats?.orders ?? 0}</span>
          <span className="stat-label">Pedidos</span>
        </Link>
        <Link to="/admin/users" className="stat-card">
          <span className="stat-number">{stats?.users ?? 0}</span>
          <span className="stat-label">Usuarios</span>
        </Link>
      </div>
    </section>
  )
}
