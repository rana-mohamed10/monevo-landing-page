import notificationBell from '../../assets/figma/dashboard/notification-bell.svg'
import DeviceStatusBar from './DeviceStatusBar'

const monthlySpending = [
  { month: 'Jul', height: 77 },
  { month: 'Aug', height: 81 },
  { month: 'Sep', height: 90 },
  { month: 'Oct', height: 80 },
] as const

function InsightsHeader() {
  return (
    <header className="insights-header">
      <h1>Insights</h1>
      <div className="dashboard-header__notification" role="img" aria-label="Notifications">
        <img src={notificationBell} alt="" />
        <span />
      </div>
    </header>
  )
}

function MonthlyIncome() {
  return (
    <section className="insights-income" aria-label="Monthly income">
      <p>Monthly income</p>
      <strong>EGP 24,000</strong>
    </section>
  )
}

function SpendingChart() {
  return (
    <div className="insights-spending-chart" role="img" aria-label="Monthly spending, July through October">
      {monthlySpending.map(({ month, height }) => (
        <div className="insights-spending-chart__month" key={month}>
          <span style={{ height: `${height}px` }} />
          <p>{month}</p>
        </div>
      ))}
    </div>
  )
}

function InsightsDetails() {
  return (
    <section className="insights-details" aria-label="Monthly insights">
      <SpendingChart />
      <div className="insights-data-row">
        <span>Expenses</span>
        <strong>EGP 16,000</strong>
      </div>
      <div className="insights-utilization">
        <p>Budget utilization · 80%</p>
        <div
          className="insights-utilization__track"
          role="progressbar"
          aria-label="Budget utilization"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={80}
        >
          <span />
        </div>
      </div>
      <div className="insights-data-row">
        <span>Cash / digital</span>
        <strong>25% / 75%</strong>
      </div>
      <p className="insights-savings">EGP 4,000 saved · 16.7% of income</p>
    </section>
  )
}

export default function InsightsScreen() {
  return (
    <main className="dashboard-page dashboard-insights" data-node-id="218:1964">
      <DeviceStatusBar variant="insights" />
      <InsightsHeader />
      <h2 className="insights-preview-title">Budget Preview</h2>
      <MonthlyIncome />
      <InsightsDetails />
    </main>
  )
}
