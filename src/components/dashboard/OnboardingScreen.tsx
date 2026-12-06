import onboardingIllustration from '../../assets/figma/dashboard/onboarding-illustration.png'
import DeviceStatusBar from './DeviceStatusBar'

export default function OnboardingScreen() {
  return (
    <main className="dashboard-page dashboard-onboarding" data-node-id="57:302">
      <DeviceStatusBar variant="home" />
      <div className="onboarding-illustration" aria-hidden="true">
        <div className="onboarding-illustration__bars">
          {[265, 336, 127, 336, 309].map((height, index) => (
            <span key={index} style={{ height }} />
          ))}
        </div>
        <div className="onboarding-illustration__image">
          <img src={onboardingIllustration} alt="" />
        </div>
      </div>
      <section className="onboarding-card" aria-labelledby="onboarding-title">
        <div className="onboarding-card__inner">
          <div className="onboarding-card__copy">
            <h1 id="onboarding-title">Your Salary, Your Smart Rules.</h1>
            <p>
              Manage your salary smarter, spend with confidence, and build better financial habits
              every month.
            </p>
          </div>
          <div className="onboarding-card__actions">
            <a className="onboarding-card__primary" href="/app/home">
              Create Account
            </a>
            <a className="onboarding-card__secondary" href="/app/home">
              Log in
            </a>
          </div>
        </div>
      </section>
      <div className="onboarding-home-indicator" aria-hidden="true" />
    </main>
  )
}
