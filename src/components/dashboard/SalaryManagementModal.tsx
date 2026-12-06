import { useEffect, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import salaryChevron from '../../assets/figma/dashboard/salary-chevron-up.svg'
import salaryCross from '../../assets/figma/dashboard/salary-cross.svg'

export type AllocationPercentages = {
  Needs: number
  Wants: number
  Savings: number
}

type SalaryManagementModalProps = {
  needs: string[]
  percentages: AllocationPercentages
  onNeedsChange: (needs: string[]) => void
  onClose: () => void
  onPercentageChange: (category: keyof AllocationPercentages, percentage: number) => void
  onSalaryChange: (salary: string) => void
}

function CategoryAccordion({
  category,
  percentage,
  expanded,
  onToggle,
  onPercentageChange,
}: {
  category: 'Wants' | 'Savings'
  percentage: number
  expanded: boolean
  onToggle: () => void
  onPercentageChange: (percentage: number) => void
}) {
  return (
    <section className="salary-modal-accordion">
      <button
        className="salary-modal-accordion__toggle"
        type="button"
        aria-expanded={expanded}
        onClick={onToggle}
      >
        <span>
          {category} <strong>{percentage}%</strong>
        </span>
        <img
          className={expanded ? 'is-expanded' : ''}
          src={salaryChevron}
          alt=""
          aria-hidden="true"
        />
      </button>
      {expanded && (
        <div className="salary-modal-accordion__content">
          <label htmlFor={`salary-${category.toLowerCase()}-percent`}>Percent of Salary</label>
          <div className="salary-modal-input">
            <input
              id={`salary-${category.toLowerCase()}-percent`}
              type="number"
              min="0"
              max="100"
              value={percentage}
              onChange={(event) => onPercentageChange(Number(event.target.value))}
            />
            <span>%</span>
          </div>
        </div>
      )}
    </section>
  )
}

export default function SalaryManagementModal({
  needs,
  percentages,
  onNeedsChange,
  onClose,
  onPercentageChange,
  onSalaryChange,
}: SalaryManagementModalProps) {
  const [salaryInput, setSalaryInput] = useState('')
  const [newNeed, setNewNeed] = useState('')
  const [expandedCategory, setExpandedCategory] = useState<keyof AllocationPercentages>('Needs')

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function addNeed(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter') return
    event.preventDefault()
    const value = newNeed.trim()
    if (!value || needs.includes(value)) return
    onNeedsChange([...needs, value])
    setNewNeed('')
  }

  return (
    <div
      className="salary-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="salary-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="salary-modal-title"
      >
        <header className="salary-modal__header">
          <h2 id="salary-modal-title">Budget Management</h2>
          <button className="salary-modal__close" type="button" onClick={onClose} aria-label="Close">
            <img src={salaryCross} alt="" />
          </button>
        </header>

        <div className="salary-modal__salary">
          <label htmlFor="salary-amount">Salary</label>
          <div className="salary-modal-input">
            <input
              id="salary-amount"
              inputMode="decimal"
              placeholder="e.g. 1000"
              value={salaryInput}
              onChange={(event) => {
                const value = event.target.value
                setSalaryInput(value)
                if (value.trim() && Number.isFinite(Number(value))) onSalaryChange(value)
              }}
            />
            <span>EGP</span>
          </div>
        </div>

        <section className="salary-modal-needs" aria-labelledby="salary-needs-title">
          <button
            className="salary-modal-accordion__toggle salary-modal-needs__toggle"
            type="button"
            aria-expanded={expandedCategory === 'Needs'}
            onClick={() =>
              setExpandedCategory((current) => (current === 'Needs' ? 'Wants' : 'Needs'))
            }
          >
            <span id="salary-needs-title">Needs</span>
            <img
              className={expandedCategory === 'Needs' ? 'is-expanded' : ''}
              src={salaryChevron}
              alt=""
              aria-hidden="true"
            />
          </button>
          {expandedCategory === 'Needs' && (
            <div className="salary-modal-needs__content">
              <div className="salary-modal-chips">
                {needs.map((need) => (
                  <span className="salary-modal-chip" key={need}>
                    {need}
                    <button
                      type="button"
                      aria-label={`Remove ${need}`}
                      onClick={() => onNeedsChange(needs.filter((item) => item !== need))}
                    >
                      <img src={salaryCross} alt="" />
                    </button>
                  </span>
                ))}
              </div>
              <input
                className="salary-modal-text-input"
                aria-label="Write your needs"
                placeholder="Write your needs"
                value={newNeed}
                onChange={(event) => setNewNeed(event.target.value)}
                onKeyDown={addNeed}
              />
              <label htmlFor="salary-needs-percent">Percent of Salary</label>
              <div className="salary-modal-input">
                <input
                  id="salary-needs-percent"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="e.g. 25"
                  value={percentages.Needs}
                  onChange={(event) =>
                    onPercentageChange('Needs', Number(event.target.value))
                  }
                />
                <span>%</span>
              </div>
              <div className="salary-modal-calculation">
                <p>The Amount Calculated</p>
                <div
                  className="salary-modal-calculation__track"
                  role="progressbar"
                  aria-label="Needs allocation"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percentages.Needs}
                >
                  <span style={{ width: `${percentages.Needs}%` }} />
                </div>
                <div className="salary-modal-calculation__summary">
                  <span>EGP 140.16 left</span>
                  <span>{percentages.Needs}%</span>
                </div>
              </div>
            </div>
          )}
        </section>

        <CategoryAccordion
          category="Wants"
          percentage={percentages.Wants}
          expanded={expandedCategory === 'Wants'}
          onToggle={() =>
            setExpandedCategory((current) => (current === 'Wants' ? 'Needs' : 'Wants'))
          }
          onPercentageChange={(percentage) => onPercentageChange('Wants', percentage)}
        />
        <CategoryAccordion
          category="Savings"
          percentage={percentages.Savings}
          expanded={expandedCategory === 'Savings'}
          onToggle={() =>
            setExpandedCategory((current) => (current === 'Savings' ? 'Needs' : 'Savings'))
          }
          onPercentageChange={(percentage) => onPercentageChange('Savings', percentage)}
        />
      </section>
    </div>
  )
}
