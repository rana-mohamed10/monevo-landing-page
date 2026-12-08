import type { ReactNode } from 'react'
import balanceTrend from '../../assets/figma/dashboard/balance-trend.svg'
import homeDivider from '../../assets/figma/dashboard/home-divider.svg'
import DashboardHeader from './DashboardHeader'
import DeviceStatusBar from './DeviceStatusBar'

const quickActions = [
  { label: 'Send', icon: 'send' },
  { label: 'Receive', icon: 'receive' },
  { label: 'Bills', icon: 'bills' },
  { label: 'Donations', icon: 'donations' },
] as const

function QuickActionIcon({ icon }: { icon: (typeof quickActions)[number]['icon'] }) {
  if (icon === 'send') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 19L19 5M9 5h10v10" />
      </svg>
    )
  }
  if (icon === 'receive') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M19 5L5 19M15 19H5V9" />
      </svg>
    )
  }
  if (icon === 'bills') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 3.5h10a2 2 0 0 1 2 2v15l-3-1.8-3 1.8-3-1.8-3 1.8v-15a2 2 0 0 1 2-2Z" />
        <path d="M9.5 8.5h5M9.5 12h5M9.5 15.5h3" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20.2S4.5 15.7 4.5 9.7A4.2 4.2 0 0 1 12 7.1a4.2 4.2 0 0 1 7.5 2.6c0 6-7.5 10.5-7.5 10.5Z" />
    </svg>
  )
}

const activities = [
  { initial: 'C', name: 'Coffee Lab', amount: '540.16', direction: 'out' },
  { initial: 'F', name: 'Salary-Factory', amount: '50,740', direction: 'in' },
  { initial: 'C', name: 'Coffee Lab', amount: '540.16', direction: 'out' },
] as const

function QuickActions() {
  return (
    <section className="home-quick-actions" aria-label="Quick actions">
      {quickActions.map(({ label, icon }) => (
        <div className="home-quick-actions__item" key={label}>
          <span className="home-quick-actions__icon" aria-hidden="true">
            <QuickActionIcon icon={icon} />
          </span>
          <span>{label}</span>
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
