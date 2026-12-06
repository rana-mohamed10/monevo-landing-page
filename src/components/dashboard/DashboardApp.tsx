import type { ReactNode } from 'react'
import BudgetScreen from './BudgetScreen'
import DashboardNavigation, { type DashboardTab } from './FloatingBottomNavigation'
import HomeScreen from './HomeScreen'
import InsightsScreen from './InsightsScreen'
import OnboardingScreen from './OnboardingScreen'
import ProfileReferenceNotice from './ProfileReferenceNotice'
import SalaryAllocationScreen from './SalaryAllocationScreen'

type DashboardAppProps = {
  pathname: string
}

function getActiveTab(pathname: string): DashboardTab {
  const route = pathname.replace(/\/+$/, '').split('/').pop()

  if (route === 'budget' || route === 'split-my-salary') return 'Budget'
  if (route === 'insights') return 'Insights'
  if (route === 'profile') return 'Profile'
  return 'Home'
}

export default function DashboardApp({ pathname }: DashboardAppProps) {
  const route = pathname.replace(/\/+$/, '').split('/').pop()

  if (route === 'onboarding') {
    return (
      <>
        <a className="skip-link" href="#onboarding-title">
          Skip to onboarding content
        </a>
        <OnboardingScreen />
      </>
    )
  }

  const activeTab = getActiveTab(pathname)
  let screen: ReactNode

  switch (activeTab) {
    case 'Budget':
      screen = route === 'split-my-salary' ? <SalaryAllocationScreen /> : <BudgetScreen />
      break
    case 'Insights':
      screen = <InsightsScreen />
      break
    case 'Profile':
      screen = <ProfileReferenceNotice />
      break
    case 'Home':
      screen = <HomeScreen />
      break
  }

  return (
    <>
      <a className="skip-link" href="#dashboard-content">
        Skip to dashboard content
      </a>
      <div id="dashboard-content">{screen}</div>
      <DashboardNavigation activeTab={activeTab} />
    </>
  )
}
