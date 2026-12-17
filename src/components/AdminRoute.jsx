
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return <div>Checking admin access...</div>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (user.app_metadata?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />
  }

  return children
}
