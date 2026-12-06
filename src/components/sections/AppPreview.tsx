import SectionIntro from '../common/SectionIntro'
import AppPreviewScreen from '../devices/AppPreviewScreen'
import PhoneMockup, { type PhoneVariant } from '../devices/PhoneMockup'

const previews: Array<{
  label: string
  fidelity: string
  description: string
  variant: PhoneVariant
}> = [
  {
    label: 'Home',
    fidelity: 'Original app screen',
    description: 'Your everyday overview.',
    variant: 'dashboard',
  },
  {
    label: 'Allocation',
    fidelity: 'Original app screen',
    description: 'A place for every priority.',
    variant: 'allocation',
  },
  {
    label: 'Transactions',
    fidelity: 'Illustrative preview',
    description: 'Every payment, organized.',
    variant: 'transactions',
  },
  {
    label: 'Analytics',
    fidelity: 'Illustrative preview',
    description: 'See the story in your spending.',
    variant: 'analytics',
  },
  {
    label: 'Savings',
    fidelity: 'Illustrative preview',
    description: 'Keep your next goal in view.',
    variant: 'savings',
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
              <PhoneMockup variant={preview.variant} size="preview">
                <AppPreviewScreen variant={preview.variant} />
              </PhoneMockup>
              <span className="phone-gallery__fidelity">{preview.fidelity}</span>
              <p>{preview.description}</p>
            </article>
          ))}
        </div>
        <p className="app-preview-note">
          Home and allocation are faithful copies of the supplied app. Transactions,
          analytics and savings are illustrative previews in the same product language.
          All financial figures are example interface data.
        </p>
      </div>
    </section>
  )
}

export default AppPreview
