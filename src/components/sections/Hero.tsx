import budgetScreen from '../../assets/figma/hero-budget-screen.png'
import homeScreen from '../../assets/figma/hero-home-screen.png'
import PhoneMockup from '../devices/PhoneMockup'
import StoreBadges from '../common/StoreBadges'

function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="container hero-section__inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            MONEY MANAGEMENT, ON YOUR TERMS
          </p>
          <h1 id="hero-title">
            Your Salary,
            <br />
            Your Rules.
          </h1>
          <p className="hero-copy__description">
            Take control of your money. Split your salary, track every expense,
            and build better financial habits — all in one simple app.
          </p>
          <div className="hero-actions">
            <a className="button button--lime" href="#download">
              Download the App
            </a>
            <a className="button button--outline" href="#features">
              Explore Features
            </a>
          </div>
          <div className="hero-downloads">
            <StoreBadges />
            <p>Made for the way you earn, spend and save.</p>
          </div>
        </div>
        <div className="hero-product" aria-label="Monevo app previews">
          <div className="hero-product__phone hero-product__phone--back">
            <PhoneMockup variant="allocation" size="hero" screenImage={budgetScreen} />
          </div>
          <div className="hero-product__phone hero-product__phone--front">
            <PhoneMockup variant="dashboard" size="hero" screenImage={homeScreen} />
          </div>
          <div className="hero-float-card hero-float-card--balance">
            <span className="hero-float-card__dot" />
            <span>
              <small>Available until payday</small>
              <strong>EGP 4,000</strong>
            </span>
          </div>
          <div className="hero-float-card hero-float-card--spending">
            <span className="hero-float-card__label">Spending progress · illustrative</span>
            <strong>80% of budget</strong>
            <span className="progress-track"><i style={{ width: '80%' }} /></span>
          </div>
          <div className="hero-float-card hero-float-card--savings">
            <span className="hero-float-card__label">Savings growth · illustrative</span>
            <strong>EGP 4,000 added</strong>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
