import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import LanguagePopup from './LanguagePopup'

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <LanguagePopup />
    </div>
  )
}

export default Layout
