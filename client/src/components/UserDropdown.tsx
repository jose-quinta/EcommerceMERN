import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts'

export default function UserDropdown() {
  const { user, permissions, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const hasPerm = (name: string) => permissions.some(p => p.name === name)
  const isSuperAdmin = user?.role === 'superadmin'
  const isAdmin = user?.role === 'admin' || isSuperAdmin

  const adminLinks = [
    { to: '/admin', label: 'Dashboard', show: isAdmin || hasPerm('access_admin') },
    { to: '/admin/products', label: 'Productos', show: isAdmin || hasPerm('manage_products') },
    { to: '/admin/orders', label: 'Pedidos', show: isAdmin || hasPerm('manage_orders') },
    { to: '/admin/users', label: 'Usuarios', show: isAdmin || hasPerm('manage_users') },
    { to: '/admin/roles', label: 'Roles', show: isAdmin || hasPerm('manage_roles') },
    { to: '/admin/permissions', label: 'Permisos', show: isAdmin || hasPerm('manage_permissions') },
  ]

  const visibleAdminLinks = adminLinks.filter(l => l.show)

  return (
    <div className="user-dropdown" ref={ref}>
      <button className="dropdown-trigger" onClick={() => setOpen(!open)}>
        {user?.username ?? 'Usuario'}
        <span className={`dropdown-arrow ${open ? 'open' : ''}`}>▼</span>
      </button>

      {open && (
        <div className="dropdown-menu">
          <div className="dropdown-header">
            {user?.username}
            <span className="dropdown-role">{user?.role}</span>
          </div>
          <div className="dropdown-items">
            <Link to="/profile" className="dropdown-item" onClick={() => setOpen(false)}>
              Mi Perfil
            </Link>
            <Link to="/orders" className="dropdown-item" onClick={() => setOpen(false)}>
              Mis Pedidos
            </Link>
            {visibleAdminLinks.length > 0 && (
              <>
                <div className="dropdown-divider" />
                {visibleAdminLinks.map(link => (
                  <Link key={link.to} to={link.to} className="dropdown-item" onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                ))}
              </>
            )}
            <div className="dropdown-divider" />
            <button className="dropdown-item dropdown-logout" onClick={() => { setOpen(false); logout() }}>
              Cerrar sesión
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
