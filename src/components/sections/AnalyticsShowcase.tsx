import spendingTrend from '../../assets/figma/analytics-expenses-over-four-months-43ffcc1a.svg'
import SectionIntro from '../common/SectionIntro'

const metrics = [
  { label: 'Income', value: '24,000' },
  { label: 'Expenses', value: '16,000' },
  { label: 'Savings contribution', value: '4,000' },
  { label: 'Available balance', value: '4,000' },
]

const spendingCategories = [
  { label: 'Needs', amount: 9600, color: 'var(--color-mint-bright)' },
  { label: 'Wants', amount: 4000, color: '#fff' },
  { label: 'Bills', amount: 2400, color: '#8c938e' },
]
const totalSpending = spendingCategories.reduce((total, category) => total + category.amount, 0)
const donutCircumference = 2 * Math.PI * 62
const donutSeparator = 2.5
const donutArcLength = donutCircumference - donutSeparator * spendingCategories.length
let donutOffset = 0
const donutSegments = spendingCategories.map((category) => {
  const share = category.amount / totalSpending
  const segmentLength = donutArcLength * share
  const segment = {
    ...category,
    percentage: Math.round(share * 100),
    dashArray: `${segmentLength} ${donutCircumference}`,
    dashOffset: -(donutOffset + donutSeparator / 2),
  }
  donutOffset += segmentLength + donutSeparator
  return segment
})

function AnalyticsShowcase() {
  return (
    <section className="section analytics-section" id="analytics">
      <div className="container">
        <SectionIntro
          eyebrow="LESS GUESSWORK. MORE PERSPECTIVE."
          title="Your Financial Picture, Made Clear."
          description="Turn everyday transactions into insights that help you make better financial decisions."
          className="analytics-section__intro"
        />
        <div className="analytics-meta">
          <span>Illustrative interface data</span>
          <span>October 2026 · All amounts in EGP</span>
        </div>
        <div className="metric-grid">
          {metrics.map((metric) => (
            <div className="metric" key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
            </div>
          ))}
        </div>
        <div className="analytics-grid">
          <article className="analytics-card analytics-card--bar">
            <h3>Income vs expenses</h3>
            <div className="chart-legend">
              <span><i className="legend-dot legend-dot--income" />Income</span>
              <span><i className="legend-dot legend-dot--expenses" />Expenses</span>
            </div>
            <div className="analytics-bars" aria-hidden="true">
              {[['68%', '43%'], ['85%', '62%'], ['73%', '80%'], ['96%', '68%']].map(([income, expense], index) => (
                <div className="analytics-bars__month" key={index}>
                  <span><i style={{ height: income }} /><b style={{ height: expense }} /></span>
                  <small>{['Jul', 'Aug', 'Sep', 'Oct'][index]}</small>
                </div>
              ))}
            </div>
            <p className="analytics-card__footnote">Oct expenses: 16,000 vs 18,000 in Sep (−11.1%).</p>
          </article>
          <article className="analytics-card analytics-card--donut">
            <h3>Where your money went</h3>
            <div className="donut-layout">
              <div
                className="donut-graphic"
                role="img"
                aria-label={`${totalSpending.toLocaleString('en-US')} EGP spent. ${donutSegments
                  .map((segment) => `${segment.label} ${segment.percentage}%`)
                  .join(', ')}.`}
              >
                <svg className="donut-graphic__chart" viewBox="0 0 160 160" aria-hidden="true">
                  <circle cx="80" cy="80" r="62" fill="none" stroke="#414942" strokeWidth="22" />
                  {donutSegments.map((segment) => (
                    <circle
                      key={segment.label}
                      cx="80"
                      cy="80"
                      r="62"
                      fill="none"
                      stroke={segment.color}
                      strokeWidth="22"
                      strokeDasharray={segment.dashArray}
                      strokeDashoffset={segment.dashOffset}
                      strokeLinecap="butt"
                      transform="rotate(-90 80 80)"
                    />
                  ))}
                </svg>
                <span className="donut-graphic__center" aria-hidden="true">
                  <strong>{totalSpending.toLocaleString('en-US')}</strong>
                  <small>EGP spent</small>
                </span>
              </div>
              <div className="donut-legend">
                {donutSegments.map((segment) => (
                  <p key={segment.label}>
                    <i className="legend-dot" style={{ backgroundColor: segment.color }} />
                    <span>{segment.label} · {segment.percentage}%</span>
                    <strong>EGP {segment.amount.toLocaleString('en-US')}</strong>
                  </p>
                ))}
              </div>
            </div>
            <p className="analytics-card__footnote">Cash 4,000 (25%) · Digital 12,000 (75%)</p>
          </article>
          <article className="analytics-card analytics-card--trend">
            <h3>Monthly spending trend</h3>
            <p className="trend-total">EGP 516 / day in Oct</p>
            <img className="trend-chart" src={spendingTrend} alt="" />
            <p className="analytics-card__footnote">15,400 → 16,100 → 18,000 → 16,000 EGP</p>
          </article>
          <article className="analytics-card analytics-card--goals">
            <h3>Make room for your goals</h3>
            <div className="goal-progress">
              <p>Savings · EGP 4,000 / 4,000 planned</p>
              <span><i style={{ width: '100%' }} /></span>
              <small>16.7% of income · 12.5% in September</small>
            </div>
            <div className="goal-progress">
              <p>Budget utilization · 80%</p>
              <span><i style={{ width: '80%' }} /></span>
              <small>EGP 16,000 spent of EGP 20,000 spending budget.</small>
            </div>
          </article>
        </div>
        <p className="analytics-disclaimer">
          Example only: EGP 24,000 income − EGP 16,000 expenses − EGP 4,000
          savings contribution = EGP 4,000 available. Savings are shown
          separately from expenses.
        </p>
      </div>
    </section>
  )
}

export default AnalyticsShowcase
