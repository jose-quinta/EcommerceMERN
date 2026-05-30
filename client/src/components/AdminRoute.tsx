import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts'

export default function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, loading } = useAuth()

  if (loading) return <div className="page-loader">Cargando...</div>
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (user?.role !== 'admin' && user?.role !== 'superadmin') return <Navigate to="/" replace />

  return <>{children}</>
}
