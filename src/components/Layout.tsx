import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Brand from './Brand'
import Footer from './Footer'

const navigation = [
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/portfolio' },
  { label: 'About', to: '/about' },
]

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Brand onClick={closeMenu} />
          <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={closeMenu} className={({ isActive }) => isActive ? 'nav-link nav-link--active type-navigation' : 'nav-link type-navigation'}>
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" onClick={closeMenu} className="button button--nav">Let’s talk <ArrowUpRight size={15} /></Link>
          </nav>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
      <main id="main-content"><Outlet /></main>
      <Footer />
    </>
  )
}
