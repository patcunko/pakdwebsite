import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/pakd.png'
import './Navbar.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on navigation
  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">
          <img src={logo} alt="Pakd logo" className="navbar__logo" />
          <span className="navbar__name">Pakd</span>
        </Link>

        <nav className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
          <Link to="/" className={pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/support" className={pathname === '/support' ? 'active' : ''}>Support</Link>
          <Link to="/privacy" className={pathname === '/privacy' ? 'active' : ''}>Privacy</Link>
          <a
            href="https://apps.apple.com/ca/app/pakd/id6761347362"
            className="btn btn-primary navbar__cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download App
          </a>
        </nav>

        <button
          className="navbar__burger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
