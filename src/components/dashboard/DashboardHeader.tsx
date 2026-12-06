import notificationBell from '../../assets/figma/dashboard/notification-bell.svg'

type DashboardHeaderProps = {
  variant: 'home' | 'budget'
}

export default function DashboardHeader({ variant }: DashboardHeaderProps) {
  return (
    <header className={`dashboard-header dashboard-header--${variant}`}>
      <div className="dashboard-header__identity">
        <div className="dashboard-header__avatar" aria-hidden="true">
          RM
        </div>
        <div className="dashboard-header__copy">
          <p>Good Morning</p>
          <p>Rana Mohamed</p>
        </div>
      </div>
      <div className="dashboard-header__notification" role="img" aria-label="Notifications">
        <img src={notificationBell} alt="" />
        <span />
      </div>
    </header>
  )
}
