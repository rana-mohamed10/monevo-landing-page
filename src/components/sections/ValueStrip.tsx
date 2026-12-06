import timeFast from '../../assets/figma/value-time-fast.svg'
import target from '../../assets/figma/value-target.svg'
import chartHistogram from '../../assets/figma/value-chart-histogram.svg'
import settingsSliders from '../../assets/figma/value-settings-sliders.svg'

const benefits = [
  { icon: settingsSliders, label: 'Smarter Salary Allocation.' },
  { icon: chartHistogram, label: 'Complete Spending Visibility.' },
  { icon: target, label: 'Better Savings Habits.' },
  { icon: timeFast, label: 'More Control Until Payday.' },
]

function ValueStrip() {
  return (
    <section className="value-strip" aria-label="Monevo benefits at a glance">
      <div className="container">
        <h2>Everything Your Money Needs, In One Place.</h2>
        <ul className="value-strip__list">
          {benefits.map((benefit) => (
            <li key={benefit.label}>
              <img src={benefit.icon} width="24" height="24" alt="" />
              <span>{benefit.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ValueStrip
