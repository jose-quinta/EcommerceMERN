import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { stripeService } from '../services/stripe.service'
import { useCart } from '../contexts'

export default function StripeSuccessPage() {
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [, setConfirmed] = useState(false)
  const [confirming, setConfirming] = useState(true)
  const { clearCart } = useCart()

  useEffect(() => {
    if (!sessionId) {
      setConfirming(false)
      return
    }

    stripeService.confirmPayment(sessionId)
      .then(async () => {
        setConfirmed(true)
        await clearCart()
      })
      .catch(() => setConfirmed(false))
      .finally(() => setConfirming(false))
  }, [sessionId])

  if (confirming) {
    return (
      <section className="page stripe-result-page">
        <div className="page-loader">Confirmando pago...</div>
      </section>
    )
  }

  return (
    <section className="page stripe-result-page">
      <div className="stripe-result-card">
        <div className="stripe-result-icon success">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h1>¡Pago exitoso!</h1>
        <p>Tu compra se ha procesado correctamente.</p>
        {sessionId && <p className="stripe-session-id">ID: {sessionId.slice(0, 20)}...</p>}
        <Link to="/orders" className="btn-primary">Ver mis pedidos</Link>
        <Link to="/" className="stripe-back-link">Volver a la tienda</Link>
      </div>
    </section>
  )
}
