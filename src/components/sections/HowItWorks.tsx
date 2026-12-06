import SectionIntro from '../common/SectionIntro'

const steps = [
  {
    number: '01',
    title: 'Set Up Your Salary',
    description: 'Enter your monthly income, payday, and financial priorities.',
  },
  {
    number: '02',
    title: 'Create Your Budget',
    description: 'Allocate your salary across bills, daily spending, and savings.',
  },
  {
    number: '03',
    title: 'Track and Improve',
    description: 'Monitor your transactions, explore insights, and improve your financial habits.',
  },
]

function HowItWorks() {
  return (
    <section className="section how-section" id="how-it-works">
      <div className="container">
        <SectionIntro
          eyebrow="A CLEARER MONTH STARTS HERE"
          title="Start Managing Your Money in Three Simple Steps."
          className="how-section__intro"
        />
        <ol className="steps-grid">
          {steps.map((step) => (
            <li className="step-card" key={step.number}>
              <span className="step-card__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HowItWorks
