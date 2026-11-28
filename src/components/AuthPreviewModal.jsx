import { useEffect } from 'react'
import { ArrowRight, Database, X } from 'lucide-react'

/**
 * Preview modal displayed when clicking Sign In, Register, or Dashboard links
 * on the landing page before auth/dashboard routes are connected.
 */
export default function AuthPreviewModal({ mode, onClose }) {
  useEffect(() => {
    if (!mode) return
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [mode, onClose])

  if (!mode) return null

  const titles = {
    login: 'Sign In to Expense Tracker',
    register: 'Create Your Free Account',
    dashboard: 'Open Live Dashboard',
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="badge-blue" style={{ width: 34, height: 34 }}>
              <Database size={16} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>
              {titles[mode] || 'Expense Tracker'}
            </h3>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
          Your React landing page is live! The next step is connecting your React Dashboard and
          authentication views directly to your existing SQL API endpoints.
        </p>

        <div className="modal-info-box">
          <div>Ready to connect endpoints:</div>
          <code>/api/expenses.php &bull; /api/budgets.php &bull; /api/stats.php</code>
        </div>

        <button
          type="button"
          className="btn btn-blue"
          style={{ width: '100%' }}
          onClick={onClose}
        >
          <span>Got it, back to landing page</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
