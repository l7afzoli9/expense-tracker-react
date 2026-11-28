import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Database,
  DollarSign,
  Download,
  FileSpreadsheet,
  Lock,
  MonitorSmartphone,
  Moon,
  PieChart,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
  Zap,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import HeroMockup from '../components/HeroMockup'
import AnalyticsPreview from '../components/AnalyticsPreview'
import AuthPreviewModal from '../components/AuthPreviewModal'
import '../styles/App.css'

const FEATURE_PILLS = [
  { icon: DollarSign, bg: '#16a34a', label: 'Monthly category budgets' },
  { icon: TrendingUp, bg: '#8b5cf6', label: 'Interactive Chart.js visual analytics' },
  { icon: AlertTriangle, bg: '#ef4444', label: 'Over-budget warning badges' },
  { icon: Download, bg: '#0ea5e9', label: 'One-click CSV spreadsheet export' },
  { icon: Moon, bg: '#f59e0b', label: 'Dark mode & glassmorphism UI' },
  { icon: Lock, bg: '#10b981', label: 'Bcrypt password encryption' },
  { icon: ShieldCheck, bg: '#6366f1', label: 'Multi-tenant SQL data isolation' },
  { icon: Database, bg: '#2563eb', label: 'RESTful GET / POST / PUT / DELETE' },
]

const SAMPLE_BUDGETS = [
  { name: 'Food & Dining', spent: 420, cap: 500, color: '#16a34a', note: '$80 remaining' },
  { name: 'Transport', spent: 165, cap: 200, color: '#2563eb', note: '$35 remaining' },
  {
    name: 'Entertainment',
    spent: 180,
    cap: 150,
    color: '#dc2626',
    note: 'Over budget by $30.00',
    over: true,
  },
]

const SAMPLE_EXPORT_ROWS = [
  { date: '2026-11-15', category: 'Groceries', amount: '$64.20' },
  { date: '2026-11-14', category: 'Gas Station', amount: '$45.00' },
  { date: '2026-11-12', category: 'Apartment Rent', amount: '$850.00' },
]

const CAPABILITY_CARDS = [
  {
    icon: Zap,
    bg: '#2563eb',
    title: 'Lightning-Fast CRUD',
    desc: 'Log expenses in seconds and sync seamlessly with your MySQL API using instant GET, POST, PUT, and DELETE requests.',
  },
  {
    icon: Target,
    bg: '#16a34a',
    title: 'Category-Level Budgeting',
    desc: 'Set specific monthly targets per category. Relational SQL constraints prevent duplicate budgets for the same period.',
  },
  {
    icon: PieChart,
    bg: '#0ea5e9',
    title: 'Real-Time Visual Analytics',
    desc: 'Contrast budget caps against actual spend with Chart.js bar, line, and breakdown doughnut visualizations.',
  },
  {
    icon: MonitorSmartphone,
    bg: '#8b5cf6',
    title: 'Responsive & Dark Mode',
    desc: 'Check and log your finances on desktop, tablet, or phone with built-in dark and light theme persistence.',
  },
]

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('expense-tracker-theme') || 'light'
  })
  const [authModalMode, setAuthModalMode] = useState(null)
  const [csvDownloaded, setCsvDownloaded] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('expense-tracker-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleDownloadSampleCsv = () => {
    const csvLines = [
      'Date,Category,Amount',
      ...SAMPLE_EXPORT_ROWS.map((r) => `${r.date},${r.category},${r.amount.replace('$', '')}`),
    ]
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'expenses-export.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    setCsvDownloaded(true)
    setTimeout(() => setCsvDownloaded(false), 2500)
  }

  return (
    <>


      <div id="top" className="landing-page">
        {/* Hero Header */}
        <header className="hero">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />

          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenAuth={setAuthModalMode}
          />

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="hero-eyebrow">
              <Sparkles size={15} />
              <span>React Frontend &bull; SQL-Backed REST API</span>
            </div>

            <h1>
              Master your money.
              <br />
              Track expenses, <em>budget with confidence.</em>
            </h1>

            <p>
              Gain complete visibility into your daily finances. Log transactions in seconds, set
              monthly category budgets, spot spending leaks with live Chart.js visuals, and stay in
              control without messy spreadsheets.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-white"
                onClick={() => setAuthModalMode('register')}
              >
                <span>Get Started Free</span>
                <ArrowRight size={17} />
              </button>
              <a href="#preview" className="btn btn-glass">
                Try Live Preview
              </a>
            </div>
          </motion.div>
        </header>

        {/* Main Content */}
        <main className="container">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
          >
            <HeroMockup onOpenAuth={setAuthModalMode} />
          </motion.div>

          {/* Section 1: Overview & Pills */}
          <section id="features" className="section-header">
            <span className="section-kicker">Everything Built-In</span>
            <h2>
              Your finances deserve clarity, not complicated spreadsheets. Track fast, budget easily.
            </h2>
            <p>
              Expense Tracker gives you an intuitive, distraction-free workspace to monitor where
              your money goes. Record daily expenses, compare spending against limits, and analyze
              your financial health at a glance.
            </p>
          </section>

          <div className="pills-container">
            <div className="pill-grid">
              {FEATURE_PILLS.map(({ icon: Icon, bg, label }) => (
                <div key={label} className="pill-item">
                  <div className="pill-icon" style={{ background: bg }}>
                    <Icon size={14} />
                  </div>
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="annotation" aria-hidden="true">
              <svg width="42" height="42" viewBox="0 0 50 50" fill="none">
                <path
                  d="M45 45 C 30 45, 10 30, 5 10"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  style={{ color: 'var(--accent-blue)' }}
                />
                <path
                  d="M5 10 L 15 12 M 5 10 L 8 20"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  style={{ color: 'var(--accent-blue)' }}
                />
              </svg>
              <span className="annotation-text">
                Zero complex setup
                <br />
                needed
              </span>
            </div>
          </div>

          <hr className="dashed-divider" />

          {/* Feature Row 1: Budgets */}
          <motion.section
            className="feature-row"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="feature-visual">
              <div className="ui-stack">
                {SAMPLE_BUDGETS.map((item) => {
                  const pct = Math.min(100, (item.spent / item.cap) * 100)
                  return (
                    <div
                      key={item.name}
                      className={`ui-card-sm ${item.over ? 'danger' : ''}`}
                    >
                      <div className="ui-card-row">
                        <strong style={{ color: item.over ? 'var(--accent-red)' : 'var(--text-main)' }}>
                          {item.name}
                        </strong>
                        <span
                          style={{
                            fontSize: '0.86rem',
                            fontWeight: 600,
                            color: item.color,
                          }}
                        >
                          ${item.spent} / ${item.cap}
                        </span>
                      </div>
                      <div className="bar-container">
                        <motion.div
                          className="bar-fill"
                          style={{ background: item.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                      <span
                        style={{
                          fontSize: '0.8rem',
                          color: item.over ? 'var(--accent-red)' : 'var(--text-muted)',
                          fontWeight: item.over ? 600 : 400,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                        }}
                      >
                        {item.over && <AlertTriangle size={13} />}
                        {item.note}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="feature-text">
              <h3>Set monthly category budgets and stop leaks before they grow</h3>
              <p>
                Define realistic monthly spending thresholds for every category. Your dashboard
                continuously compares actual expenses against targets and alerts you the moment a
                category goes over budget.
              </p>
              <ul className="feature-checklist">
                <li>
                  <span className="check-circle">
                    <Check size={12} />
                  </span>
                  Automatic remaining balance per category
                </li>
                <li>
                  <span className="check-circle">
                    <Check size={12} />
                  </span>
                  Instant red warning states when limits are exceeded
                </li>
              </ul>
            </div>
          </motion.section>

          {/* Feature Row 2: Live Analytics */}
          <motion.section
            id="analytics"
            className="feature-row reverse"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="feature-visual">
              <AnalyticsPreview theme={theme} />
            </div>

            <div className="feature-text">
              <h3>Visualize your spending habits with live Chart.js analytics</h3>
              <p>
                Numbers alone don&apos;t tell the whole story. Integrated dual charts present your
                financial trends cleanly: a mixed bar/line chart contrasting budget caps against
                actual spend, plus an interactive category breakdown.
              </p>
              <ul className="feature-checklist">
                <li>
                  <span className="check-circle">
                    <Check size={12} />
                  </span>
                  Switch between comparison and distribution charts
                </li>
                <li>
                  <span className="check-circle">
                    <Check size={12} />
                  </span>
                  Powered directly by your SQL stats endpoint
                </li>
              </ul>
            </div>
          </motion.section>

          {/* Feature Row 3: CSV Export */}
          <motion.section
            className="feature-row"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="feature-visual">
              <div className="ui-export-card">
                <div className="export-header">
                  <div className="export-file-info">
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        background: 'var(--accent-blue-light)',
                        borderRadius: 12,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--accent-blue)',
                        flexShrink: 0,
                      }}
                    >
                      <FileSpreadsheet size={20} />
                    </div>
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                        expenses-export.csv
                      </strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Instant spreadsheet download
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
                    onClick={handleDownloadSampleCsv}
                  >
                    {csvDownloaded ? <Check size={14} /> : <Download size={14} />}
                    <span>{csvDownloaded ? 'Saved!' : 'Sample CSV'}</span>
                  </button>
                </div>

                <table className="export-table-preview">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Category</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SAMPLE_EXPORT_ROWS.map((row) => (
                      <tr key={`${row.date}-${row.category}`}>
                        <td>{row.date}</td>
                        <td>{row.category}</td>
                        <td style={{ fontWeight: 600 }}>{row.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--accent-blue)',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <Check size={14} />
                  Formatted for Excel, Google Sheets &amp; Accounting
                </div>
              </div>
            </div>

            <div className="feature-text">
              <h3>Export complete financial logs with a single click</h3>
              <p>
                You always own your data. Whenever you need to file taxes, generate monthly reports,
                or run deeper spreadsheet formulas, export your full transaction history cleanly into
                standard CSV format.
              </p>
            </div>
          </motion.section>

          {/* 2x2 Capabilities Grid */}
          <section style={{ marginTop: '6rem' }}>
            <div className="section-header" style={{ textAlign: 'left', marginLeft: 0 }}>
              <span className="section-kicker">Architecture</span>
              <h2>
                Everything you need to track spending,
                <br />
                nothing you don&apos;t.
              </h2>
              <p style={{ maxWidth: 680 }}>
                Built for speed, clarity, and daily reliability — pairing a responsive React interface
                with a clean relational MySQL database and RESTful API.
              </p>
            </div>

            <div className="grid-2x2">
              {CAPABILITY_CARDS.map(({ icon: Icon, bg, title, desc }) => (
                <div key={title} className="grid-card">
                  <div className="grid-card-icon" style={{ background: bg }}>
                    <Icon size={22} />
                  </div>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* CTA & Footer */}
        <footer className="cta-section">
          <div className="cta-icon">
            <Wallet size={26} />
          </div>
          <h2>
            Take control of your personal
            <br />
            finances today.
          </h2>
          <p>
            Start tracking your expenses and mastering your monthly budgets in a clean, private, and
            intuitive dashboard.
          </p>

          <div className="hero-actions" style={{ marginBottom: '2rem' }}>
            <button
              type="button"
              className="btn btn-blue"
              onClick={() => setAuthModalMode('register')}
            >
              <span>Create Free Account</span>
              <ArrowRight size={17} />
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setAuthModalMode('login')}
            >
              Sign In
            </button>
          </div>

          <div className="footer-links">
            <div style={{ maxWidth: 480, lineHeight: 1.65 }}>
              <strong style={{ color: 'var(--text-main)' }}>Expense Tracker</strong> — Full-stack
              personal finance application powered by React, MySQL, Chart.js &amp; REST APIs.
              <br />
              <br />
              Self-hosted, private, and built for clarity.
            </div>

            <div className="footer-nav-col">
              <div className="footer-nav-group">
                <a href="#preview">Live Preview</a>
                <a href="#features">Features</a>
                <a href="#analytics">Analytics</a>
              </div>
              <div className="footer-nav-group">
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setAuthModalMode('dashboard')}
                >
                  Dashboard
                </button>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setAuthModalMode('login')}
                >
                  Login
                </button>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setAuthModalMode('register')}
                >
                  Register
                </button>
              </div>
            </div>
          </div>

          <div className="footer-copyright">
            All rights reserved, {new Date().getFullYear()} &bull; Expense Tracker
          </div>

          <div className="footer-graphic" />
        </footer>

        <AuthPreviewModal
          mode={authModalMode}
          onClose={() => setAuthModalMode(null)}
        />
      </div>
    </>
  )
}
