
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard,
  Users,
  Package,
  Image,
  LogOut,
  Home,
  Settings
} from 'lucide-react'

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

      <header className="bg-green-900 text-white p-5 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Golden Grove Admin
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-600 px-4 py-2 rounded-lg flex gap-2 items-center"
        >
          <LogOut size={18} />
          Logout
        </button>
      </header>

      <div className="flex">

        <aside className="w-64 bg-white min-h-screen p-5 shadow">
          <nav className="space-y-5">

            <p className="font-bold text-gray-400">ADMIN MENU</p>

            <button className="flex gap-3 items-center text-green-800">
              <LayoutDashboard /> Dashboard
            </button>

            <button className="flex gap-3 items-center">
              <Users /> Customers
            </button>

            <button className="flex gap-3 items-center">
              <Package /> Products
            </button>

            <button className="flex gap-3 items-center">
              <Image /> Gallery
            </button>

            <button className="flex gap-3 items-center">
              <Settings /> Settings
            </button>

            <button
              onClick={() => navigate('/')}
              className="flex gap-3 items-center"
            >
              <Home /> Visit Website
            </button>

          </nav>
        </aside>

        <main className="flex-1 p-8">

          <h2 className="text-3xl font-bold text-gray-800">
            Welcome, Administrator!
          </h2>

          <p className="text-gray-500 mt-2">
            {user?.email}
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">

            <div className="bg-white p-6 rounded-xl shadow">
              <Users className="text-green-700 mb-3" size={30} />
              <h3 className="font-semibold">Customers</h3>
              <p className="text-gray-500 text-sm">
                Customer management
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <Package className="text-green-700 mb-3" size={30} />
              <h3 className="font-semibold">Products</h3>
              <p className="text-gray-500 text-sm">
                Manage avocado products
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <Image className="text-green-700 mb-3" size={30} />
              <h3 className="font-semibold">Gallery</h3>
              <p className="text-gray-500 text-sm">
                Manage website images
              </p>
            </div>

          </div>

          <div className="bg-white p-6 rounded-xl shadow mt-8">
            <h3 className="text-xl font-bold">
              Admin Account
            </h3>

            <p className="text-gray-600 mt-3">
              Email: {user?.email}
            </p>

            <p className="text-green-700 mt-2">
              Authenticated account
            </p>
          </div>

        </main>
      </div>
    </div>
  )
}
