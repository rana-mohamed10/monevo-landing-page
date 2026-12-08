import SectionIntro from '../common/SectionIntro'
import PhoneMockup, { type PhoneVariant } from '../devices/PhoneMockup'
import closerHome from '../../assets/figma/closer-home.png'
import closerAllocation from '../../assets/figma/closer-allocation.png'
import closerTransactions from '../../assets/figma/closer-transactions.png'
import closerAnalytics from '../../assets/figma/closer-analytics.png'
import closerSavings from '../../assets/figma/closer-savings.png'

const previews: Array<{
  label: string
  description: string
  variant: PhoneVariant
  screenImage: string
}> = [
  {
    label: 'Home',
    description: 'Your everyday overview.',
    variant: 'dashboard',
    screenImage: closerHome,
  },
  {
    label: 'Allocation',
    description: 'A place for every priority.',
    variant: 'allocation',
    screenImage: closerAllocation,
  },
  {
    label: 'Transactions',
    description: 'Every payment, organized.',
    variant: 'transactions',
    screenImage: closerTransactions,
  },
  {
    label: 'Analytics',
    description: 'See the story in your spending.',
    variant: 'analytics',
    screenImage: closerAnalytics,
  },
  {
    label: 'Savings',
    description: 'Keep your next goal in view.',
    variant: 'savings',
    screenImage: closerSavings,
  },
]

function AppPreview() {
  return (
    <section className="section app-preview-section" id="app-preview">
      <div className="container">
        <SectionIntro
          eyebrow="A CLOSER LOOK"
          title="Your Financial Assistant, Always Within Reach."
          description="One familiar place to check in with your money, wherever the day takes you."
          className="app-preview-section__intro"
        />
        <div className="phone-gallery">
          {previews.map((preview) => (
            <article className="phone-gallery__item" key={preview.label}>
              <span className="phone-gallery__label">{preview.label}</span>
              <PhoneMockup
                variant={preview.variant}
                size="preview"
                screenImage={preview.screenImage}
              />
              <p>{preview.description}</p>
            </article>
          ))}
        </div>
        <p className="app-preview-note">
          All financial figures are example interface data.
        </p>
      </div>
    </section>
  )
}

export default AppPreview
