import budgetBattery from '../../assets/figma/dashboard/budget-status-battery.svg'
import budgetNetwork from '../../assets/figma/dashboard/budget-status-network.svg'
import budgetTime from '../../assets/figma/dashboard/budget-status-time.svg'
import budgetWifi from '../../assets/figma/dashboard/budget-status-wifi.svg'
import homeBattery from '../../assets/figma/dashboard/status-battery-light.svg'
import homeIndicator from '../../assets/figma/dashboard/home-status-indicator.svg'
import homeNetwork from '../../assets/figma/dashboard/status-network-light.svg'
import homeTime from '../../assets/figma/dashboard/status-time-941.svg'
import homeWifi from '../../assets/figma/dashboard/status-wifi-light.svg'
import insightsBattery from '../../assets/figma/dashboard/insights-status-battery.svg'
import insightsNetwork from '../../assets/figma/dashboard/insights-status-signal.svg'
import insightsWifi from '../../assets/figma/dashboard/insights-status-wifi.svg'

type StatusBarVariant = 'home' | 'budget' | 'insights'

type StatusAssets = {
  network: string
  wifi: string
  battery: string
  time?: string
}

const statusAssets: Record<StatusBarVariant, StatusAssets> = {
  home: {
    network: homeNetwork,
    wifi: homeWifi,
    battery: homeBattery,
    time: homeTime,
  },
  budget: {
    network: budgetNetwork,
    wifi: budgetWifi,
    battery: budgetBattery,
    time: budgetTime,
  },
  insights: {
    network: insightsNetwork,
    wifi: insightsWifi,
    battery: insightsBattery,
  },
}

type DeviceStatusBarProps = {
  variant: StatusBarVariant
}

export default function DeviceStatusBar({ variant }: DeviceStatusBarProps) {
  const assets = statusAssets[variant]

  return (
    <div className={`dashboard-status-bar dashboard-status-bar--${variant}`} aria-hidden="true">
      {assets.time ? (
        <img className="dashboard-status-bar__time-image" src={assets.time} alt="" />
      ) : (
        <span className="dashboard-status-bar__time">9:41</span>
      )}
      <div className="dashboard-status-bar__icons">
        <img className="dashboard-status-bar__network" src={assets.network} alt="" />
        <img className="dashboard-status-bar__wifi" src={assets.wifi} alt="" />
        <img className="dashboard-status-bar__battery" src={assets.battery} alt="" />
      </div>
      {variant !== 'insights' && (
        <img className="dashboard-status-bar__indicator" src={homeIndicator} alt="" />
      )}
    </div>
  )
}
