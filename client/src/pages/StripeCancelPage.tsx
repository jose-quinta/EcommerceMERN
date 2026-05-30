import { Link } from 'react-router-dom'

export default function StripeCancelPage() {
  return (
    <section className="page stripe-result-page">
      <div className="stripe-result-card">
        <div className="stripe-result-icon cancelled">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        </div>
        <h1>Pago cancelado</h1>
        <p>No se realizó ningún cobro. Podés intentar de nuevo cuando quieras.</p>
        <Link to="/cart" className="btn-primary">Volver al carrito</Link>
        <Link to="/" className="stripe-back-link">Volver a la tienda</Link>
      </div>
    </section>
  )
}
