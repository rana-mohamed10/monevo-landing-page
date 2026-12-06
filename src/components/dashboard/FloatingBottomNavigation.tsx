import navBudget from '../../assets/figma/dashboard/nav-budget-icon.svg'
import navHome from '../../assets/figma/dashboard/nav-home-icon.svg'
import navInsights from '../../assets/figma/dashboard/nav-insights-icon.svg'
import navProfile from '../../assets/figma/dashboard/nav-profile-icon.svg'

export type DashboardTab = 'Home' | 'Budget' | 'Insights' | 'Profile'

const navigationItems: ReadonlyArray<{
  label: DashboardTab
  href: string
  icon: string
}> = [
  { label: 'Home', href: '/app/home', icon: navHome },
  { label: 'Budget', href: '/app/budget', icon: navBudget },
  { label: 'Insights', href: '/app/insights', icon: navInsights },
  { label: 'Profile', href: '/app/profile', icon: navProfile },
]

type FloatingBottomNavigationProps = {
  activeTab: DashboardTab
}

export default function FloatingBottomNavigation({
  activeTab,
}: FloatingBottomNavigationProps) {
  return (
    <div className="floating-navigation">
      <nav className="floating-navigation__pill" aria-label="Primary">
        {navigationItems.map(({ label, href, icon }) => {
          const isActive = activeTab === label

          return (
            <a
              className={`floating-navigation__item${isActive ? ' is-active' : ''}`}
              href={href}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              key={label}
              data-name={`${label} / ${isActive ? 'Active' : 'Inactive'}`}
            >
              <img src={icon} alt="" />
              {isActive && <span>{label}</span>}
            </a>
          )
        })}
      </nav>
      <div className="floating-navigation__safe-area" aria-hidden="true">
        <span className="floating-navigation__home-indicator" />
      </div>
    </div>
  )
}
