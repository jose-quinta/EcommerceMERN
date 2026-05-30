import { Link } from 'react-router-dom'
import { useAuth, useCart } from '../contexts'
import UserDropdown from './UserDropdown'

export default function Navbar() {
  const { isAuthenticated } = useAuth()
  const { itemCount } = useCart()

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">WebStore</Link>
      </div>

      <div className="navbar-links">
        <Link to="/products">Productos</Link>
        <Link to="/categories">Categorías</Link>
      </div>

      <div className="navbar-right">
        <Link to="/cart" className="cart-link" aria-label="Carrito">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
        </Link>

        <div className="navbar-auth">
          {isAuthenticated ? (
            <UserDropdown />
          ) : (
            <>
              <Link to="/login">Iniciar sesión</Link>
              <Link to="/register" className="btn-register">Registrarse</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
