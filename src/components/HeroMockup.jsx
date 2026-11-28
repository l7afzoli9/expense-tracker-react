import { useMemo, useState } from 'react'
import { ArcElement, Chart as ChartJS, Tooltip } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import { ArrowRight, Calendar, Plus, Sparkles } from 'lucide-react'

ChartJS.register(ArcElement, Tooltip)

const MONTHS_DATA = {
  Oct: {
    label: 'October 2026',
    budget: 2400,
    categories: { Food: 390, Rent: 850, Transport: 145, Entertainment: 120 },
    recent: [
      { id: 1, title: 'Whole Foods Market', category: 'Food', date: 'Oct 28', amount: 68.4 },
      { id: 2, title: 'Metro Transit Pass', category: 'Transport', date: 'Oct 25', amount: 42.0 },
      { id: 3, title: 'City Apartment', category: 'Rent', date: 'Oct 01', amount: 850.0 },
    ],
  },
  Nov: {
    label: 'November 2026',
    budget: 2400,
    categories: { Food: 420, Rent: 850, Transport: 165.5, Entertainment: 205 },
    recent: [
      { id: 4, title: 'Fresh Groceries', category: 'Food', date: 'Nov 15', amount: 64.2 },
      { id: 5, title: 'Gas Station', category: 'Transport', date: 'Nov 14', amount: 45.0 },
      { id: 6, title: 'Streaming & Cinema', category: 'Entertainment', date: 'Nov 12', amount: 34.5 },
    ],
  },
  Dec: {
    label: 'December 2026',
    budget: 2600,
    categories: { Food: 510, Rent: 850, Transport: 210, Entertainment: 295 },
    recent: [
      { id: 7, title: 'Holiday Dinner', category: 'Food', date: 'Dec 18', amount: 94.0 },
      { id: 8, title: 'Winter Rail Ticket', category: 'Transport', date: 'Dec 14', amount: 78.0 },
      { id: 9, title: 'Gift Box & Events', category: 'Entertainment', date: 'Dec 10', amount: 112.0 },
    ],
  },
}

const DEMO_EXPENSES = [
  { title: 'Artisan Coffee & Lunch', category: 'Food', amount: 24.5 },
  { title: 'Uber City Ride', category: 'Transport', amount: 18.75 },
  { title: 'Concert Ticket', category: 'Entertainment', amount: 55.0 },
]

const CATEGORY_COLORS = ['#2563eb', '#8b5cf6', '#10b981', '#f59e0b']

/**
 * Interactive overlapping hero dashboard preview with month switcher,
 * live Chart.js doughnut chart, and one-click demo expense addition.
 */
export default function HeroMockup({ onOpenAuth }) {
  const [selectedMonth, setSelectedMonth] = useState('Nov')
  const [addedItems, setAddedItems] = useState([])

  const current = MONTHS_DATA[selectedMonth]

  const { totalsByCategory, totalSpent, recentList } = useMemo(() => {
    const merged = { ...current.categories }
    const monthAdditions = addedItems.filter((item) => item.month === selectedMonth)

    monthAdditions.forEach((item) => {
      merged[item.category] = (merged[item.category] || 0) + item.amount
    })

    const total = Object.values(merged).reduce((sum, val) => sum + val, 0)
    const combinedRecent = [...monthAdditions, ...current.recent].slice(0, 3)

    return {
      totalsByCategory: merged,
      totalSpent: total,
      recentList: combinedRecent,
    }
  }, [current, addedItems, selectedMonth])

  const progressPct = Math.min(100, Math.round((totalSpent / current.budget) * 100))
  const isOverBudget = totalSpent > current.budget

  const handleAddDemoExpense = () => {
    const nextDemo = DEMO_EXPENSES[addedItems.length % DEMO_EXPENSES.length]
    setAddedItems((prev) => [
      {
        id: Date.now(),
        month: selectedMonth,
        title: nextDemo.title,
        category: nextDemo.category,
        date: 'Just now',
        amount: nextDemo.amount,
      },
      ...prev,
    ])
  }

  const doughnutData = {
    labels: Object.keys(totalsByCategory),
    datasets: [
      {
        data: Object.values(totalsByCategory),
        backgroundColor: CATEGORY_COLORS,
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  }

  const doughnutOptions = {
    cutout: '68%',
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => ` $${Number(ctx.raw).toFixed(2)}`,
        },
      },
    },
    maintainAspectRatio: false,
  }

  return (
    <section id="preview" className="hero-mockup-wrapper">
      <div className="mockup-window">
        <div className="mockup-header">
          <div className="mockup-header-left">
            <div className="mockup-nav">
              <Calendar size={15} />
              <span>Monthly Overview — {current.label}</span>
            </div>
            <div className="month-tabs" role="tablist" aria-label="Select month">
              {Object.keys(MONTHS_DATA).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={selectedMonth === m}
                  className={`month-tab ${selectedMonth === m ? 'active' : ''}`}
                  onClick={() => setSelectedMonth(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="mockup-header-right">
            <div className={`mockup-badge ${isOverBudget ? 'warning' : ''}`}>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: isOverBudget ? '#ef4444' : '#10b981',
                }}
              />
              {isOverBudget ? 'Over Monthly Budget' : 'Budget on Track'}
            </div>
            <button
              type="button"
              className="demo-add-btn"
              onClick={handleAddDemoExpense}
            >
              <Plus size={14} />
              <span>Add Demo Expense</span>
            </button>
          </div>
        </div>

        <div className="mockup-body">
          <div className="mockup-grid">
            <div className="mockup-inner-card">
              <div>
                <div className="mockup-card-label">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className={`status-dot ${isOverBudget ? 'warn' : ''}`} />
                    <span
                      style={{
                        fontSize: '0.86rem',
                        color: 'var(--text-muted)',
                        fontWeight: 600,
                      }}
                    >
                      Active Month Progress ({progressPct}%)
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.76rem',
                      color: 'var(--accent-blue)',
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <Sparkles size={13} />
                    Interactive Preview
                  </span>
                </div>

                <h3>
                  ${totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}{' '}
                  <span className="mockup-amount-sub">
                    / ${current.budget.toLocaleString('en-US', { minimumFractionDigits: 2 })} spent
                  </span>
                </h3>

                <div className="mini-progress">
                  <div
                    className={`mini-progress-fill ${isOverBudget ? 'over' : ''}`}
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="mockup-stats-row">
                  {Object.entries(totalsByCategory).map(([name, val]) => (
                    <div key={name} className="mockup-stat-box">
                      <span>{name}</span>
                      <strong>${val.toFixed(2)}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="btn btn-blue"
                style={{ width: '100%' }}
                onClick={() => onOpenAuth('dashboard')}
              >
                <span>Start Tracking Expenses</span>
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="mockup-side-panel">
              <div className="side-panel-header">
                <h4>Live Spending Split</h4>
                <span className="side-panel-chip">Chart.js</span>
              </div>

              <div className="mini-chart-row">
                <div className="mini-doughnut-box">
                  <Doughnut data={doughnutData} options={doughnutOptions} />
                </div>
                <div className="mini-legend">
                  {Object.entries(totalsByCategory).map(([name, val], idx) => (
                    <div key={name} className="mini-legend-item">
                      <span className="mini-legend-label">
                        <span
                          className="legend-dot"
                          style={{ background: CATEGORY_COLORS[idx] }}
                        />
                        {name}
                      </span>
                      <strong style={{ color: 'var(--text-main)' }}>
                        {Math.round((val / totalSpent) * 100)}%
                      </strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="side-panel-header" style={{ marginTop: '0.15rem' }}>
                <h4>Recent Activity</h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Try &ldquo;Add Demo Expense&rdquo;
                </span>
              </div>

              <div className="recent-tx-list">
                {recentList.map((tx) => (
                  <div key={tx.id} className="recent-tx-item">
                    <div className="recent-tx-left">
                      <strong>{tx.title}</strong>
                      <span>
                        {tx.category} &bull; {tx.date}
                      </span>
                    </div>
                    <span className="recent-tx-amount">-${tx.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
