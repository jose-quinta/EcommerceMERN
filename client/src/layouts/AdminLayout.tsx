import { Outlet, Link, useLocation } from 'react-router-dom'

const adminLinks = [
  { to: '/admin', label: 'Dashboard', exact: true },
  { to: '/admin/products', label: 'Productos' },
  { to: '/admin/categories', label: 'Categorías' },
  { to: '/admin/subcategories', label: 'Subcategorías' },
  { to: '/admin/orders', label: 'Pedidos' },
  { to: '/admin/users', label: 'Usuarios' },
  { to: '/admin/roles', label: 'Roles' },
  { to: '/admin/permissions', label: 'Permisos' },
]

export default function AdminLayout() {
  const { pathname } = useLocation()

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>Admin</h2>
        <nav>
          {adminLinks.map(link => {
            const isActive = link.exact ? pathname === link.to : pathname.startsWith(link.to)
            return (
              <Link key={link.to} to={link.to} className={isActive ? 'active' : ''}>
                {link.label}
              </Link>
            )
          })}
        </nav>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  )
}
