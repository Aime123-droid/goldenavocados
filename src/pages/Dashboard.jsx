
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    const { error } = await logout()

    if (error) {
      alert(error.message)
      return
    }

    navigate('/login')
  }

  return (
    <main className="dashboard-page">
      <section className="dashboard-card">
        <h1>Welcome to Golden Grove Avocados!</h1>
        <p>Your account is successfully connected.</p>

        <div className="user-profile">
          <h2>My Account</h2>

          <p>
            <strong>Name:</strong>{' '}
            {user?.user_metadata?.full_name || 'Customer'}
          </p>

          <p>
            <strong>Email:</strong> {user?.email}
          </p>
        </div>

        <div className="dashboard-actions">
          <Link to="/">Back to Home</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </section>
    </main>
  )
}
