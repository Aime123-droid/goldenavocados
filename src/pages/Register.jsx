
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (form.password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      const { data, error } = await register(
        form.name,
        form.email,
        form.password
      )

      if (error) throw error

      if (data.session) {
        navigate('/dashboard')
      } else {
        setShowSuccess(true)
      }
    } catch (err) {
      setError(err.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link to="/" className="auth-brand">
          Golden Grove <span>Avocados</span>
        </Link>

        <h1>Create your account</h1>
        <p>Join Golden Grove Avocados today.</p>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            name="name"
            type="text"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="At least 8 characters"
            value={form.password}
            onChange={handleChange}
            required
          />

          <label>Confirm Password</label>
          <input
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            placeholder="Confirm your password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          <label className="auth-checkbox">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show passwords
          </label>

          <button type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>

      {/* Registration Success Dialog */}
      {showSuccess && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-title"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl">

            <button
              type="button"
              onClick={() => navigate('/login')}
              className="absolute right-4 top-4 rounded-full p-2 text-gray-400 hover:bg-gray-100"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle size={46} className="text-green-600" />
            </div>

            <h2
              id="success-title"
              className="mb-3 text-2xl font-bold text-green-800"
            >
              Account created!
            </h2>

            <p className="mb-7 text-gray-600 leading-relaxed">
              Check your email to verify your account.
            </p>

            <button
              type="button"
              onClick={() => navigate('/login')}
              className="w-full rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              Go to Login
            </button>

            <p className="mt-4 text-sm text-gray-400">
              Golden Grove Avocados
            </p>
          </div>
        </div>
      )}
    </main>
  )
}
