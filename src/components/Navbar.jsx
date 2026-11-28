import { useState } from 'react'
import { Menu, Moon, Sun, Wallet, X } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)



  return (
    <div className="nav-wrapper">
      <nav className="nav" aria-label="Main navigation">
        <a href="#top" className="brand">
          <div className="brand-icon">
            <Wallet size={18} />
          </div>
          <span>Expense Tracker</span>
        </a>

        <div className="nav-links">

          <a href="#features" className="nav-link">
            Features
          </a>
          <a href="#analytics" className="nav-link">
            Analytics
          </a>

          <Link 
            to='/Login'
            className="nav-link"
          >
            Sign In
          </Link>
          <Link 
            to='/Signup'
            className="nav-pill-cta"
          >
            Get Started
          </Link>
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        <div className="nav-mobile-actions">
          <button
            type="button"
            className="theme-toggle-btn mobile-only-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-drawer">
          <a href="#preview" onClick={() => setMenuOpen(false)}>
            Live Preview
          </a>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="#analytics" onClick={() => setMenuOpen(false)}>
            Analytics
          </a>
          <Link to="/Login" onClick={() => setMenuOpen(false)}>
            Sign In
          </Link>
          <Link to="/Signup" onClick={() => setMenuOpen(false)}>
            Get Started
          </Link>
          <button
            type="button"
            onClick={() => {
              onToggleTheme()
              setMenuOpen(false)
            }}
          >
            {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          </button>
        </div>
      )}
    </div>
  )
}
