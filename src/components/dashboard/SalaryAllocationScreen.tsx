import { useState } from 'react'
import needsIcon from '../../assets/figma/features-fi-rr-home-ceed917c.svg'
import savingsIcon from '../../assets/figma/features-piggy-bank1-2d255a94.svg'
import wantsIcon from '../../assets/figma/features-wishlist-heart1-924d5618.svg'
import minusIcon from '../../assets/figma/features-fi-sr-minus-small-86ced491.svg'
import plusIcon from '../../assets/figma/features-fi-sr-plus-small-f2590f70.svg'
import backIcon from '../../assets/figma/features-turn-left1-1005afce.svg'
import editIcon from '../../assets/figma/features-pencil2-5cd7f3c3.svg'
import DeviceStatusBar from './DeviceStatusBar'
import SalaryManagementModal, { type AllocationPercentages } from './SalaryManagementModal'

const categories = [
  { name: 'Needs', details: 'Rent, Bills, Groceries', icon: needsIcon },
  { name: 'Wants', details: 'Clothes, Makeup', icon: wantsIcon },
  { name: 'Savings', details: 'Rent, Bills, Groceries', icon: savingsIcon },
] as const

function formatSalary(value: string) {
  const amount = Number(value)
  if (!Number.isFinite(amount)) return '18,540.16'
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

function MonthlySalary({ amount }: { amount: string }) {
  return (
    <section className="salary-split-summary" aria-label="Monthly salary">
      <p>Monthly Salary</p>
      <p className="salary-split-summary__amount">
        <span>EGP</span>
        <strong>{formatSalary(amount)}</strong>
      </p>
    </section>
  )
}

function PercentageControl({
  category,
  percentage,
  onChange,
}: {
  category: keyof AllocationPercentages
  percentage: number
  onChange: (category: keyof AllocationPercentages, change: number) => void
}) {
  return (
    <div className="salary-split-card__control">
      <button
        type="button"
        aria-label={`Decrease ${category} percentage`}
        disabled={percentage <= 0}
        onClick={() => onChange(category, -5)}
      >
        <img src={minusIcon} alt="" />
      </button>
      <span>{percentage}%</span>
      <button
        type="button"
        aria-label={`Increase ${category} percentage`}
        disabled={percentage >= 100}
        onClick={() => onChange(category, 5)}
      >
        <img src={plusIcon} alt="" />
      </button>
    </div>
  )
}

function CategoryCard({
  category,
  percentage,
  onChange,
}: {
  category: (typeof categories)[number]
  percentage: number
  onChange: (category: keyof AllocationPercentages, change: number) => void
}) {
  return (
    <section className="salary-split-card" aria-label={`${category.name} salary allocation`}>
      <div className="salary-split-card__header">
        <div className="salary-split-card__identity">
          <span className="salary-split-card__icon">
            <img src={category.icon} alt="" />
          </span>
          <h2>{category.name}</h2>
        </div>
        <PercentageControl category={category.name} percentage={percentage} onChange={onChange} />
      </div>
      <p className="salary-split-card__amount">
        <span>EGP</span>
        <strong>18,540.16</strong>
      </p>
      <p className="salary-split-card__details">{category.details}</p>
    </section>
  )
}

export default function SalaryAllocationScreen() {
  const [isEditing, setIsEditing] = useState(false)
  const [salary, setSalary] = useState('18540.16')
  const [percentages, setPercentages] = useState<AllocationPercentages>({
    Needs: 40,
    Wants: 20,
    Savings: 25,
  })
  const [needs, setNeeds] = useState(['Bills', 'Groc.', 'Rent'])

  function adjustPercentage(category: keyof AllocationPercentages, change: number) {
    setPercentages((current) => ({
      ...current,
      [category]: Math.max(0, Math.min(100, current[category] + change)),
    }))
  }

  function setPercentage(category: keyof AllocationPercentages, value: number) {
    if (!Number.isFinite(value)) return
    setPercentages((current) => ({
      ...current,
      [category]: Math.max(0, Math.min(100, value)),
    }))
  }

  return (
    <main className="dashboard-page dashboard-salary-split" data-node-id="112:1111">
      <DeviceStatusBar variant="home" />
      <header className="salary-split-header">
        <div className="salary-split-header__title">
          <a className="salary-split-header__back" href="/app/budget" aria-label="Back to Budget">
            <img src={backIcon} alt="" />
          </a>
          <h1>Split My Salary</h1>
        </div>
        <button
          className="salary-split-header__edit"
          type="button"
          aria-label="Edit salary allocation"
          onClick={() => setIsEditing(true)}
        >
          <img src={editIcon} alt="" />
        </button>
      </header>

      <div className="salary-split-content">
        <MonthlySalary amount={salary} />
        <div className="salary-split-categories">
          {categories.map((category) => (
            <CategoryCard
              key={category.name}
              category={category}
              percentage={percentages[category.name]}
              onChange={adjustPercentage}
            />
          ))}
        </div>
      </div>

      {isEditing && (
        <SalaryManagementModal
          needs={needs}
          percentages={percentages}
          onNeedsChange={setNeeds}
          onClose={() => setIsEditing(false)}
          onPercentageChange={setPercentage}
          onSalaryChange={setSalary}
        />
      )}
    </main>
  )
}
