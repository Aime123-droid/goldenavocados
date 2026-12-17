import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LogOut, Home, Users, Package, Settings, LayoutDashboard } from 'lucide-react'

export default function Admin() {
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
    <div className="min-h-screen bg-gray-100">
      <header className="bg-green-900 text-white px-6 py-5 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Golden Grove Admin</h1>
          <p className="text-green-200 text-sm">Administration Dashboard</p>
        </div>

        <div className="flex gap-3">
          <Link to="/" className="bg-white text-green-900 px-4 py-2 rounded-lg">
            <Home className="inline mr-2" size={18} />
            Home
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-600 px-4 py-2 rounded-lg"
          >
            <LogOut className="inline mr-2" size={18} />
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800">
          Welcome, Administrator!
        </h2>

        <p className="text-gray-600 mt-2">
          You are signed in as {user?.email}.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <LayoutDashboard className="text-green-700 mb-3" size={30} />
            <h3 className="font-bold text-xl">Dashboard</h3>
            <p className="text-gray-500 mt-2">Overview of your website.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <Users className="text-green-700 mb-3" size={30} />
            <h3 className="font-bold text-xl">Users</h3>
            <p className="text-gray-500 mt-2">User management will be added here.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <Package className="text-green-700 mb-3" size={30} />
            <h3 className="font-bold text-xl">Products</h3>
            <p className="text-gray-500 mt-2">Product management will be added here.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <Settings className="text-green-700 mb-3" size={30} />
            <h3 className="font-bold text-xl">Settings</h3>
            <p className="text-gray-500 mt-2">Website settings will be added here.</p>
          </div>
        </div>
      </main>
    </div>
  )
}
