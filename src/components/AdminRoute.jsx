import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ADMIN_EMAIL = 'aimeprincecyuzuzo10@gmail.com'

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="p-6">Checking administrator access...</div>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
    return <Navigate to="/" replace />
  }

  return children
}
