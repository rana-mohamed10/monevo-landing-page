import type { ReactNode } from 'react'
import balanceTrend from '../../assets/figma/dashboard/balance-trend.svg'
import homeDivider from '../../assets/figma/dashboard/home-divider.svg'
import quickActionArrow from '../../assets/figma/dashboard/quick-action-arrow.svg'
import DashboardHeader from './DashboardHeader'
import DeviceStatusBar from './DeviceStatusBar'

const quickActions = ['Send', 'Receive', 'Bills', 'Donations'] as const

const activities = [
  { initial: 'C', name: 'Coffee Lab', amount: '540.16', direction: 'out' },
  { initial: 'F', name: 'Salary-Factory', amount: '50,740', direction: 'in' },
  { initial: 'C', name: 'Coffee Lab', amount: '540.16', direction: 'out' },
] as const

function QuickActions() {
  return (
    <section className="home-quick-actions" aria-label="Quick actions">
      {quickActions.map((action) => (
        <div className="home-quick-actions__item" key={action}>
          <span className="home-quick-actions__icon" aria-hidden="true">
            <img src={quickActionArrow} alt="" />
          </span>
          <span>{action}</span>
        </div>
      ))}
    </section>
  )
}

function ActivityAmount({ direction, amount }: { direction: 'in' | 'out'; amount: string }) {
  const sign = direction === 'in' ? '+' : '-'

  return (
    <p className={`home-activity__amount home-activity__amount--${direction}`}>
      <span>{sign}</span>
      <span>EGP</span>
      <strong>{amount}</strong>
    </p>
  )
}

function ActivityRow({
  initial,
  name,
  amount,
  direction,
}: {
  initial: string
  name: string
  amount: string
  direction: 'in' | 'out'
}) {
  return (
    <div className="home-activity" role="listitem">
      <div className="home-activity__details">
        <span className="home-activity__avatar" aria-hidden="true">
          {initial}
        </span>
        <div className="home-activity__copy">
          <p>{name}</p>
          <p>Today, 09:14 AM</p>
        </div>
      </div>
      <ActivityAmount direction={direction} amount={amount} />
    </div>
  )
}

function ActivitySeparator() {
  return (
    <img className="home-activity-divider" src={homeDivider} alt="" aria-hidden="true" />
  )
}

function RecentActivities() {
  const rows: ReactNode[] = []

  activities.forEach((activity, index) => {
    if (index > 0) rows.push(<ActivitySeparator key={`divider-${index}`} />)
    rows.push(<ActivityRow {...activity} key={`${activity.name}-${index}`} />)
  })

  return (
    <section className="home-recent-activities" aria-labelledby="recent-activities-title">
      <div className="home-recent-activities__heading">
        <h2 id="recent-activities-title">Recent Activities</h2>
        <span>See all</span>
      </div>
      <div className="home-recent-activities__list" role="list">
        {rows}
      </div>
    </section>
  )
}

function BalanceSummary() {
  return (
    <div className="home-balance">
      <p className="home-balance__label">Total Balance</p>
      <p className="home-balance__amount">
        <span>EGP</span>
        <strong>18,540.16</strong>
      </p>
      <div className="home-balance__change">
        <img src={balanceTrend} alt="" />
        <p>
          <strong>13%</strong> vs last month
        </p>
      </div>
    </div>
  )
}

function PaymentCard() {
  return (
    <>
      <div className="home-payment-card-shadow" aria-hidden="true" />
      <div className="home-payment-card" role="img" aria-label="Payment card ending in 8256, dated 07/30">
        <span>**** 8256</span>
        <span>07/30</span>
      </div>
    </>
  )
}

function HomeScreenContent() {
  return (
    <>
      <DeviceStatusBar variant="home" />
      <section className="dashboard-home__hero" aria-label="Account overview">
        <DashboardHeader variant="home" />
        <BalanceSummary />
        <PaymentCard />
      </section>
      <QuickActions />
      <RecentActivities />
    </>
  )
}

export function HomeScreenPreview() {
  return (
    <div className="dashboard-home app-preview-home__page" data-node-id="22:2">
      <HomeScreenContent />
    </div>
  )
}

export default function HomeScreen() {
  return (
    <main className="dashboard-page dashboard-home" data-node-id="22:2">
      <HomeScreenContent />
    </main>
  )
}
