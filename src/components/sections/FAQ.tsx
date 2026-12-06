import plusIcon from '../../assets/figma/faq-plus.svg'
import minusIcon from '../../assets/figma/faq-minus.svg'
import SectionIntro from '../common/SectionIntro'

const questions = [
  'What is this application?',
  'How does salary allocation work?',
  'Can I track both cash and digital transactions?',
  'Can I customize my monthly budget?',
  'How can I track my savings goals?',
  'Does the app remind me about upcoming bills?',
  'How does the AI financial assistant work?',
  'Is my financial information secure?',
  'Is the application free to use?',
]

function FAQ() {
  return (
    <section className="section faq-section" id="faq">
      <div className="container">
        <SectionIntro
          eyebrow="A LITTLE MORE CLARITY"
          title="Your questions, answered."
          description="The essentials before you make your first plan."
          className="faq-section__intro"
        />
        <div className="faq-list" aria-label="Frequently asked questions">
          <article className="faq-item faq-item--open">
            <div className="faq-question">
              <h3>{questions[0]}</h3>
              <img src={minusIcon} alt="" width="24" height="24" />
            </div>
            <p>
              It’s a personal-finance and salary-management app for planning your
              income, tracking cash and digital expenses, organizing bills and
              building savings habits in one place.
            </p>
          </article>
          {questions.slice(1).map((question) => (
            <div className="faq-item" key={question}>
              <div className="faq-question">
                <h3>{question}</h3>
                <img src={plusIcon} alt="" width="24" height="24" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
