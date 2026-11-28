import { motion } from 'framer-motion'
import { ArrowLeft, Compass, Home, LogIn, Sparkles, Wallet } from 'lucide-react'
import { Link, useInRouterContext } from 'react-router-dom'

import '../styles/App.css'

function SafeNavLink({ to, className, children }) {
  const inRouter = useInRouterContext()
  if (inRouter) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a href={to} className={className}>
      {children}
    </a>
  )
}

export default function NotFound() {
  return (
    <div className="notfound-page">
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      <motion.div
        className="notfound-card"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="notfound-brand">
          <div className="notfound-brand-icon">
            <Wallet size={17} />
          </div>
          <span>Expense Tracker</span>
        </div>

        <div className="notfound-icon-badge">
          <Compass size={30} />
        </div>

        <div className="notfound-pill">
          <Sparkles size={13} />
          <span>Error 404 &bull; Route Missing</span>
        </div>

        <div className="notfound-code">404</div>
        <h1>
          We couldn&apos;t find <em>that page.</em>
        </h1>
        <p>
          The page you&apos;re looking for may have moved, been renamed, or doesn&apos;t exist yet.
          Head back to the home page or sign in to view your finances.
        </p>

        <div className="notfound-actions">
          <SafeNavLink to="/" className="btn btn-blue">
            <Home size={17} />
            <span>Back to Home</span>
          </SafeNavLink>
          <SafeNavLink to="/login" className="btn btn-outline">
            <LogIn size={17} />
            <span>Sign In</span>
          </SafeNavLink>
        </div>

        <SafeNavLink to="/" className="notfound-back-link">
          <ArrowLeft size={14} />
          <span>Return to Expense Tracker overview</span>
        </SafeNavLink>
      </motion.div>
    </div>
  )
}