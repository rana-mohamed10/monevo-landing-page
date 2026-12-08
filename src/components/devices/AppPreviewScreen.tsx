import type { ReactNode } from 'react'
import { HomeScreenPreview } from '../dashboard/HomeScreen'
import type { PhoneVariant } from './PhoneMockup'
import bellIcon from '../../assets/figma/app-preview-bell-d8e29223.svg'
import budgetIcon from '../../assets/figma/app-preview-budget20-06c93209.svg'
import homeIcon from '../../assets/figma/app-preview-house-chimney-blank1-a298ebf0.svg'
import allocationHomeIcon from '../../assets/figma/app-preview-fi-rr-home-ce0bbe14.svg'
import profileIcon from '../../assets/figma/app-preview-fi-rr-user-af5736c9.svg'
import insightsIcon from '../../assets/figma/app-preview-insights21-fcd28b19.svg'
import activeInsightsIcon from '../../assets/figma/app-preview-insights20-f1bb9950.svg'
import timeIcon from '../../assets/figma/app-preview-941-0d113687.svg'
import statusBattery from '../../assets/figma/app-preview-ios-battery-full-11e5f6ac.svg'
import statusSignal from '../../assets/figma/app-preview-ios-signal-f64baa82.svg'
import statusWifi from '../../assets/figma/app-preview-ios-wifi-signal-99808a33.svg'
import allocationBattery from '../../assets/figma/app-preview-battery-light-27ca993f.svg'
import allocationIndicator from '../../assets/figma/app-preview-indicator-578f9a25.svg'
import allocationNetwork from '../../assets/figma/app-preview-network-signal-light-b821b755.svg'
import allocationWifi from '../../assets/figma/app-preview-wi-fi-signal-light-d79e800c.svg'
import minusIcon from '../../assets/figma/app-preview-fi-sr-minus-small-e6fa5d22.svg'
import plusIcon from '../../assets/figma/app-preview-fi-sr-plus-small-a10e8687.svg'
import pencilIcon from '../../assets/figma/app-preview-pencil2-07c6c53d.svg'
import piggyBankIcon from '../../assets/figma/app-preview-piggy-bank1-c2c8c9f0.svg'
import searchIcon from '../../assets/figma/app-preview-search-4fd534f0.svg'
import wishlistIcon from '../../assets/figma/app-preview-wishlist-heart1-a2a7e325.svg'

type NavigationTab = 'Home' | 'Budget' | 'Insights' | 'Profile'

const navigationTabs: Array<{ name: NavigationTab; icon: string; activeIcon?: string }> = [
  { name: 'Home', icon: homeIcon },
  { name: 'Budget', icon: budgetIcon },
  { name: 'Insights', icon: insightsIcon, activeIcon: activeInsightsIcon },
  { name: 'Profile', icon: profileIcon },
]

function PreviewNavigation({
  activeTab,
  size,
}: {
  activeTab: NavigationTab
  size: 'mini' | 'scaled'
}) {
  return (
    <div className={`app-preview-nav app-preview-nav--${size}`} aria-hidden="true">
      <div className="app-preview-nav__pill">
        {navigationTabs.map(({ name, icon, activeIcon }) => (
          <span
            className={`app-preview-nav__item${activeTab === name ? ' is-active' : ''}`}
            key={name}
          >
            <img src={activeTab === name ? activeIcon ?? icon : icon} alt="" />
            {activeTab === name && <span>{name}</span>}
          </span>
        ))}
      </div>
      <div className="app-preview-nav__safe-area">
        <span />
      </div>
    </div>
  )
}

function DeviceStatus() {
  return (
    <div className="app-preview-status">
      <span>9:41</span>
      <div className="app-preview-status__icons">
        <img src={statusSignal} alt="" />
        <img src={statusWifi} alt="" />
        <img src={statusBattery} alt="" />
      </div>
    </div>
  )
}

function AppHeader({ title, showNotification = true }: { title: string; showNotification?: boolean }) {
  return (
    <div className="app-preview-screen__header">
      <span>{title}</span>
      {showNotification && <img src={bellIcon} alt="" />}
    </div>
  )
}

function IllustrativeScreen({
  title,
  activeTab,
  showNotification = true,
  children,
}: {
  title: string
  activeTab: NavigationTab
  showNotification?: boolean
  children: ReactNode
}) {
  return (
    <div className="app-preview-illustrative-screen">
      <DeviceStatus />
      <AppHeader title={title} showNotification={showNotification} />
      {children}
      <PreviewNavigation activeTab={activeTab} size="mini" />
    </div>
  )
}

const transactionRows = [
  { name: 'Salary', details: '27 Oct · Income · Digital', amount: '+24,000', income: true },
  { name: 'Groceries', details: '28 Oct · Needs · Digital', amount: '−850' },
  { name: 'Coffee', details: '28 Oct · Wants · Cash', amount: '−90' },
  { name: 'Transport', details: '29 Oct · Needs · Cash', amount: '−120' },
  { name: 'Internet', details: '30 Oct · Bills · Digital', amount: '−400' },
]

function TransactionsScreen() {
  return (
    <IllustrativeScreen title="Transactions" activeTab="Budget" showNotification={false}>
      <div className="app-preview-summary">
        <span>October expenses</span>
        <strong>EGP 16,000</strong>
      </div>
      <div className="app-preview-transactions">
        <div className="app-preview-search">
          <img src={searchIcon} alt="" />
          <span>Search transactions</span>
        </div>
        {transactionRows.map(({ name, details, amount, income }) => (
          <div className="app-preview-transaction" key={name}>
            <div>
              <strong>{name}</strong>
              <span>{details}</span>
            </div>
            <strong className={income ? 'is-income' : ''}>{amount}</strong>
          </div>
        ))}
      </div>
    </IllustrativeScreen>
  )
}

const spendingBars = [
  { month: 'Jul', height: 43.436 },
  { month: 'Aug', height: 45.692 },
  { month: 'Sep', height: 50.769 },
  { month: 'Oct', height: 45.128 },
]

function AnalyticsScreen() {
  return (
    <IllustrativeScreen title="Analytics" activeTab="Insights">
      <div className="app-preview-summary">
        <span>Monthly income</span>
        <strong>EGP 24,000</strong>
      </div>
      <div className="app-preview-analytics">
        <div className="app-preview-bars">
          {spendingBars.map(({ month, height }) => (
            <div className="app-preview-bar-group" key={month}>
              <span style={{ height }} />
              <small>{month}</small>
            </div>
          ))}
        </div>
        <div className="app-preview-data-row">
          <strong>Expenses</strong>
          <strong>EGP 16,000</strong>
        </div>
        <strong className="app-preview-budget-label">Budget utilization · 80%</strong>
        <div className="app-preview-progress">
          <span style={{ width: '80%' }} />
        </div>
        <div className="app-preview-data-row">
          <strong>Cash / digital</strong>
          <strong>25% / 75%</strong>
        </div>
        <span className="app-preview-saved-label">EGP 4,000 saved · 16.7% of income</span>
      </div>
    </IllustrativeScreen>
  )
}

function SavingsScreen() {
  return (
    <IllustrativeScreen title="Savings" activeTab="Budget">
      <div className="app-preview-summary">
        <span>Saved across 2 goals</span>
        <strong>EGP 18,000</strong>
      </div>
      <div className="app-preview-goals">
        <GoalCard
          title="Emergency fund"
          amount="EGP 12,000 / 30,000"
          progress={40}
          note="EGP 2,000 monthly · Target Jun 2027"
        />
        <GoalCard
          title="New laptop"
          amount="EGP 6,000 / 20,000"
          progress={30}
          note="EGP 2,000 monthly · Target May 2027"
        />
        <div className="app-preview-create-goal">+ Create goal</div>
      </div>
    </IllustrativeScreen>
  )
}

function GoalCard({
  title,
  amount,
  progress,
  note,
}: {
  title: string
  amount: string
  progress: number
  note: string
}) {
  return (
    <div className="app-preview-goal">
      <strong>{title}</strong>
      <span>{amount}</span>
      <div className="app-preview-progress">
        <span style={{ width: `${progress}%` }} />
      </div>
      <small>{note}</small>
    </div>
  )
}

const allocationRows = [
  { name: 'Needs', percent: '40%', detail: 'Rent, Bills, Groceries', icon: allocationHomeIcon },
  { name: 'Wants', percent: '20%', detail: 'Clothes, Makeup', icon: wishlistIcon },
  { name: 'Savings', percent: '25%', detail: 'Rent, Bills, Groceries', icon: piggyBankIcon },
]

function AllocationStatus() {
  return (
    <div className="app-preview-allocation__status">
      <div className="app-preview-allocation__time">
        <img src={timeIcon} alt="" />
      </div>
      <img className="app-preview-allocation__indicator" src={allocationIndicator} alt="" />
      <div className="app-preview-allocation__icons">
        <img src={allocationNetwork} alt="" />
        <img src={allocationWifi} alt="" />
        <img src={allocationBattery} alt="" />
      </div>
    </div>
  )
}

function AllocationScreen() {
  return (
    <div className="app-preview-allocation-screen">
      <AllocationStatus />
      <div className="app-preview-allocation__header">
        <div className="app-preview-allocation__title">
          <strong>Split My Salary</strong>
        </div>
        <span className="app-preview-allocation__edit">
          <img src={pencilIcon} alt="" />
        </span>
      </div>
      <div className="app-preview-allocation__content">
        <div className="app-preview-salary">
          <span>Monthly Salary</span>
          <strong><small>EGP</small> 18,540.16</strong>
        </div>
        <div className="app-preview-allocation__rows">
          {allocationRows.map(({ name, percent, detail, icon }) => (
            <div className="app-preview-allocation-row" key={name}>
              <div className="app-preview-allocation-row__top">
                <div className="app-preview-allocation-row__name">
                  <span className="app-preview-allocation-row__icon">
                    <img src={icon} alt="" />
                  </span>
                  <strong>{name}</strong>
                </div>
                <div className="app-preview-allocation-row__controls">
                  <span><img src={minusIcon} alt="" /></span>
                  <small>{percent}</small>
                  <span><img src={plusIcon} alt="" /></span>
                </div>
              </div>
              <div className="app-preview-allocation-row__data">
                <strong className="app-preview-allocation-row__amount">
                  <small>EGP</small> 18,540.16
                </strong>
                <span className="app-preview-allocation-row__detail">{detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <PreviewNavigation activeTab="Budget" size="mini" />
    </div>
  )
}

function DashboardScreen() {
  return (
    <div className="app-preview-home">
      <div className="app-preview-home__scaled">
        <HomeScreenPreview />
      </div>
      <PreviewNavigation activeTab="Home" size="scaled" />
    </div>
  )
}

export default function AppPreviewScreen({ variant }: { variant: PhoneVariant }) {
  switch (variant) {
    case 'dashboard':
      return <DashboardScreen />
    case 'allocation':
      return <AllocationScreen />
    case 'transactions':
      return <TransactionsScreen />
    case 'analytics':
      return <AnalyticsScreen />
    case 'savings':
      return <SavingsScreen />
  }
}
