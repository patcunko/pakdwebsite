import { Link } from 'react-router-dom'
import logo from '../assets/pakd.png'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link to="/" className="footer__logo-link">
            <img src={logo} alt="Pakd logo" className="footer__logo" />
            <span className="footer__name">Pakd</span>
          </Link>
          <p className="footer__tagline">Plan smarter. Travel better.</p>
        </div>

        <nav className="footer__nav">
          <div className="footer__col">
            <h4>App</h4>
            <a href="https://apps.apple.com/ca/app/pakd/id6761347362" target="_blank" rel="noopener noreferrer">
              App Store
            </a>
          </div>
          <div className="footer__col">
            <h4>Company</h4>
            <Link to="/">Home</Link>
            <Link to="/support">Support</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
        </nav>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} Pakd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
