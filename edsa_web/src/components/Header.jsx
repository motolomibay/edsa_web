import { NavLink } from 'react-router-dom'
import edsaLogo from '../assets/img/edsa-logo.png'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/events', label: 'Events' },
  { path: '/news', label: 'News' },
]

function Header() {
  return (
    <header className="site-header">
      <div className="header-content">
        <div className="brand">
          <img src={edsaLogo} alt="EDSA logo" className="brand-logo" />
          <div className="brand-copy">
            <span className="brand-title">Ethiopian Dental Student Association</span>
            <span className="brand-subtitle">Advancing oral health leadership nationwide</span>
          </div>
        </div>
        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link--active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
