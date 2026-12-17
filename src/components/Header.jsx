
import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, UserRound, LogOut } from 'lucide-react'
import LanguageSwitcher from './LanguageSwitcher'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'

function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const { user, loading, logout } = useAuth()

  const logoPath = `${import.meta.env.BASE_URL}logo-icon.svg`

  const userName =
    user?.user_metadata?.full_name || 'My Account'

  const navLinks = [
    { name: t('home'), path: '/' },
    { name: t('about'), path: '/about' },
    { name: t('services'), path: '/services' },
    { name: t('gallery'), path: '/gallery' },
    { name: t('products'), path: '/products' },
    { name: t('contact'), path: '/contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  async function handleLogout() {
    const { error } = await logout()

    if (error) {
      alert(error.message)
      return
    }

    setIsMobileMenuOpen(false)
    navigate('/')
  }

  const linkClasses = (path) => {
    const active = location.pathname === path

    return `px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
      active
        ? 'bg-green-600 text-white'
        : isScrolled
          ? 'text-green-800 hover:bg-green-50'
          : 'text-white hover:bg-white/10'
    }`
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logoPath}
              alt="Golden Grove Avocado Farm"
              className="w-12 h-12 object-contain"
            />

            <div className="flex flex-col">
              <span className={`font-bold text-lg ${
                isScrolled ? 'text-green-800' : 'text-white'
              }`}>
                Golden Grove
              </span>

              <span className={`text-xs ${
                isScrolled ? 'text-green-600' : 'text-green-100'
              }`}>
                Avocado Farm
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={linkClasses(link.path)}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Account Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher />

            {!loading && (
              user ? (
                <>
                  <Link
                    to="/dashboard"
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 font-semibold ${
                      isScrolled
                        ? 'bg-green-50 text-green-800'
                        : 'bg-white/10 text-white'
                    }`}
                  >
                    <UserRound size={18} />
                    {userName}
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className={`rounded-lg border px-4 py-2 font-semibold ${
                      isScrolled
                        ? 'border-green-700 text-green-700'
                        : 'border-white text-white'
                    }`}
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
                  >
                    Register
                  </Link>
                </>
              )
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden rounded-lg p-2 ${
              isScrolled ? 'text-green-800' : 'text-white'
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 rounded-xl bg-white p-4 shadow-xl">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`rounded-lg px-4 py-3 font-medium ${
                    location.pathname === link.path
                      ? 'bg-green-600 text-white'
                      : 'bg-green-50 text-green-800'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="mt-4">
              <LanguageSwitcher />
            </div>

            {!loading && (
              <div className="mt-4 flex flex-col gap-3">
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      className="flex items-center justify-center gap-2 rounded-lg bg-green-100 px-4 py-3 font-semibold text-green-800"
                    >
                      <UserRound size={18} />
                      {userName} - My Account
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 font-semibold text-white"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="rounded-lg border border-green-700 px-4 py-3 text-center font-semibold text-green-700"
                    >
                      Login
                    </Link>

                    <Link
                      to="/register"
                      className="rounded-lg bg-green-600 px-4 py-3 text-center font-semibold text-white"
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
