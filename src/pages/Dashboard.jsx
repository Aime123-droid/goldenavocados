
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import {
  Leaf,
  UserRound,
  Mail,
  Home,
  LogOut,
  CheckCircle,
  ShieldCheck
} from 'lucide-react'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const name =
    user?.user_metadata?.full_name || 'Golden Grove Member'

  const email = user?.email || 'Email unavailable'

  async function handleLogout() {
    const { error } = await logout()

    if (error) {
      alert(error.message)
      return
    }

    navigate('/login')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100">

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-green-100 p-3">
              <Leaf className="text-green-700" size={28} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-green-900">
                Golden Grove
              </h1>
              <p className="text-xs text-green-600">
                Avocado Farm
              </p>
            </div>
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 font-semibold text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>
      </header>

      {/* Welcome Section */}
      <section className="mx-auto max-w-6xl px-6 py-16">

        <div className="mb-10 rounded-3xl bg-gradient-to-r from-green-800 to-green-600 p-8 text-white shadow-xl md:p-12">

          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <Leaf size={38} />
          </div>

          <p className="mb-2 font-medium text-green-100">
            MEMBER DASHBOARD
          </p>

          <h2 className="mb-4 text-3xl font-bold md:text-5xl">
            Welcome to Golden Grove Avocados!
          </h2>

          <p className="max-w-2xl text-lg leading-relaxed text-green-50">
            Your account is successfully connected.
            We're delighted to have you as part of our community.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm">
            <CheckCircle size={18} />
            Account connected
          </div>

        </div>

        {/* Account Card */}
        <div className="grid gap-8 md:grid-cols-3">

          <div className="rounded-2xl border border-green-100 bg-white p-7 shadow-sm md:col-span-2">

            <div className="mb-8 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  My Account
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Your personal account information
                </p>
              </div>

              <div className="rounded-xl bg-green-100 p-3">
                <UserRound size={26} className="text-green-700" />
              </div>
            </div>

            {/* Name */}
            <div className="mb-5 flex items-center gap-4 rounded-xl bg-green-50 p-5">
              <div className="rounded-lg bg-white p-3">
                <UserRound className="text-green-700" />
              </div>

              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-semibold text-gray-900">
                  {name}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 rounded-xl bg-green-50 p-5">
              <div className="rounded-lg bg-white p-3">
                <Mail className="text-green-700" />
              </div>

              <div className="min-w-0">
                <p className="text-sm text-gray-500">Email Address</p>
                <p className="break-all font-semibold text-gray-900">
                  {email}
                </p>
              </div>
            </div>

          </div>

          {/* Account Status */}
          <div className="rounded-2xl border border-green-100 bg-white p-7 shadow-sm">

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
              <ShieldCheck size={30} className="text-green-700" />
            </div>

            <h3 className="text-xl font-bold text-gray-900">
              Account Status
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Your account information is connected to Golden Grove.
            </p>

            <div className="mt-6 rounded-xl bg-green-50 p-4">
              <p className="flex items-center gap-2 font-semibold text-green-700">
                <CheckCircle size={18} />
                Connected
              </p>
            </div>

          </div>

        </div>

        {/* Bottom Navigation */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-7 py-4 font-semibold text-white shadow-md transition hover:bg-green-800"
          >
            <Home size={19} />
            Back to Home
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-7 py-4 font-semibold text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>

        </div>

      </section>

      <footer className="border-t border-green-100 bg-white py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Golden Grove Avocados. All rights reserved.
      </footer>

    </main>
  )
}
