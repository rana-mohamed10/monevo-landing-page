import { useState } from 'react'
import plusIcon from '../../assets/figma/faq-plus.svg'
import SectionIntro from '../common/SectionIntro'

const questions = [
  {
    question: 'What is Monevo?',
    answer:
      'Monevo is a personal-finance app concept for planning your salary, organizing a monthly budget, tracking spending and building savings habits in one place.',
  },
  {
    question: 'How does salary management work?',
    answer:
      'Allocate portions of your monthly income to Needs, Wants and Savings, then adjust the percentages to suit your priorities. Figures in this preview are examples.',
  },
  {
    question: 'How can I organize my monthly budget?',
    answer:
      'Group spending into categories such as bills, groceries and personal purchases, then review your totals and budget progress throughout the month.',
  },
  {
    question: 'Can I track cash and digital transactions?',
    answer:
      'The Monevo design supports organizing spending by payment type, so cash and digital activity can be reviewed together or separately.',
  },
  {
    question: 'How do savings goals work?',
    answer:
      'Set a goal amount and monthly contribution, then follow the amount saved and your progress toward the target.',
  },
  {
    question: 'Can I track recurring bills?',
    answer:
      'Bills can be grouped in your budget to keep regular expenses visible. Reminder setup is not connected in this website preview.',
  },
  {
    question: 'How does the AI financial assistant work?',
    answer:
      'It is designed to summarize spending patterns and offer budgeting suggestions. Treat suggestions as general information, not professional financial advice.',
  },
  {
    question: 'Is my financial data secure?',
    answer:
      'This website is a front-end preview and does not connect to bank accounts or store financial data. For a live app, review its current privacy and security information.',
  },
  {
    question: 'Is Monevo free?',
    answer:
      "This preview does not include confirmed pricing. Check Monevo's official app listing or channels for current plan details.",
  },
  {
    question: 'How can I get started?',
    answer:
      "Check Monevo's official app listing for availability, then follow its onboarding steps. This website preview uses sample data and has no account connection.",
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="section faq-section" id="faq">
      <div className="container">
        <SectionIntro
          eyebrow="A LITTLE MORE CLARITY"
          title="Your questions, answered."
          description="The essentials before you make your first plan."
          className="faq-section__intro"
        />
        <div className="faq-list">
          {questions.map(({ question, answer }, index) => {
            const isOpen = openIndex === index
            const answerId = `faq-answer-${index}`

            return (
              <article className={`faq-item${isOpen ? ' faq-item--open' : ''}`} key={question}>
                <h3 className="faq-question">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{question}</span>
                    <img
                      className="faq-question__icon"
                      src={plusIcon}
                      alt=""
                      width="24"
                      height="24"
                    />
                  </button>
                </h3>
                <div
                  className="faq-answer"
                  id={answerId}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer__inner">
                    <p>{answer}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQ
