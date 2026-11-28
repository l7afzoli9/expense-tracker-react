import { useState } from 'react'
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'
import { BarChart3, CheckCircle2 } from 'lucide-react'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
)

/**
 * Interactive Chart.js preview card allowing visitors to switch between
 * Spent vs. Budget bar/line chart and Category Breakdown doughnut chart.
 */
export default function AnalyticsPreview({ theme }) {
  const [activeTab, setActiveTab] = useState('comparison')

  const textColor = theme === 'dark' ? '#cbd5e1' : '#475569'
  const gridColor = theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)'

  const comparisonData = {
    labels: ['Food', 'Rent', 'Transport', 'Utilities', 'Fun'],
    datasets: [
      {
        type: 'line',
        label: 'Budget Cap ($)',
        data: [500, 850, 200, 220, 150],
        borderColor: '#10b981',
        backgroundColor: '#10b981',
        borderWidth: 2,
        borderDash: [5, 5],
        tension: 0.35,
        pointRadius: 3,
      },
      {
        type: 'bar',
        label: 'Actual Spent ($)',
        data: [420, 850, 165, 195, 180],
        backgroundColor: ['#2563eb', '#4f46e5', '#3b82f6', '#0ea5e9', '#ef4444'],
        borderRadius: 8,
        barThickness: 22,
      },
    ],
  }

  const comparisonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: textColor,
          boxWidth: 10,
          usePointStyle: true,
          font: { size: 11, family: 'Inter, sans-serif' },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: textColor, font: { size: 11 } },
      },
      y: {
        grid: { color: gridColor },
        ticks: {
          color: textColor,
          font: { size: 11 },
          callback: (value) => `$${value}`,
        },
      },
    },
  }

  const distributionData = {
    labels: ['Rent (47%)', 'Food (23%)', 'Utilities (11%)', 'Entertainment (10%)', 'Transport (9%)'],
    datasets: [
      {
        data: [850, 420, 195, 180, 165],
        backgroundColor: ['#4f46e5', '#2563eb', '#0ea5e9', '#ef4444', '#10b981'],
        borderWidth: 0,
      },
    ],
  }

  const distributionOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '62%',
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: textColor,
          boxWidth: 10,
          usePointStyle: true,
          font: { size: 11, family: 'Inter, sans-serif' },
        },
      },
    },
  }

  return (
    <div className="analytics-card">
      <div className="analytics-card-top">
        <div className="analytics-title-wrap">
          <div className="badge-blue">
            <BarChart3 size={18} />
          </div>
          <div>
            <strong style={{ display: 'block', fontSize: '0.94rem' }}>
              Spent vs. Budget Visualizer
            </strong>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              Live Chart.js monthly sync
            </span>
          </div>
        </div>

        <div className="analytics-tabs">
          <button
            type="button"
            className={`analytics-tab ${activeTab === 'comparison' ? 'active' : ''}`}
            onClick={() => setActiveTab('comparison')}
          >
            Bar &amp; Line
          </button>
          <button
            type="button"
            className={`analytics-tab ${activeTab === 'distribution' ? 'active' : ''}`}
            onClick={() => setActiveTab('distribution')}
          >
            Breakdown
          </button>
        </div>
      </div>

      <div className="chart-canvas-wrap">
        {activeTab === 'comparison' ? (
          <Bar data={comparisonData} options={comparisonOptions} />
        ) : (
          <Doughnut data={distributionData} options={distributionOptions} />
        )}
      </div>

      <div className="analytics-footer-bar">
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            color: 'var(--accent-green)',
            fontWeight: 600,
          }}
        >
          <CheckCircle2 size={15} />
          +$759.50 below total cap
        </span>
        <span style={{ color: 'var(--text-muted)' }}>1 alert in Entertainment</span>
      </div>
    </div>
  )
}
