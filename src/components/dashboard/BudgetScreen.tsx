import { useState } from 'react'
import allocationArc from '../../assets/figma/dashboard/budget-arc-backdrop.svg'
import budgetCategoryHome from '../../assets/figma/dashboard/budget-category-home.svg'
import budgetDivider from '../../assets/figma/dashboard/budget-divider.svg'
import allocationBlue from '../../assets/figma/dashboard/budget-segment-blue.svg'
import allocationGreen from '../../assets/figma/dashboard/budget-segment-green.svg'
import allocationOrange from '../../assets/figma/dashboard/budget-segment-orange.svg'
import DashboardHeader from './DashboardHeader'
import DeviceStatusBar from './DeviceStatusBar'

function AllocationChart() {
  return (
    <div className="budget-chart" role="img" aria-label="Auto allocation: 50 percent needs, 30 percent wants, and 20 percent savings">
      <div className="budget-chart__rotated" aria-hidden="true">
        <img className="budget-chart__arc" src={allocationArc} alt="" />
        <img className="budget-chart__segment budget-chart__segment--blue" src={allocationBlue} alt="" />
        <img className="budget-chart__segment budget-chart__segment--green" src={allocationGreen} alt="" />
        <img className="budget-chart__segment budget-chart__segment--orange" src={allocationOrange} alt="" />
        <span className="budget-chart__percent budget-chart__percent--50">50%</span>
        <span className="budget-chart__percent budget-chart__percent--20">20%</span>
        <span className="budget-chart__percent budget-chart__percent--30">30%</span>
      </div>
      <svg className="budget-chart__arc-label" viewBox="0 0 280 280" aria-hidden="true">
        <defs>
          <path id="budget-allocation-label-curve" d="M 213 49 A 120 120 0 0 1 213 231" />
        </defs>
        <text>
          <textPath
            href="#budget-allocation-label-curve"
            startOffset="50%"
            textAnchor="middle"
          >
            Rent, Bills, Groceries
          </textPath>
        </text>
      </svg>
    </div>
  )
}

type AllocationCategory = 'Needs' | 'Wants' | 'Savings'

function AllocationTabs({
  selected,
  onSelect,
}: {
  selected: AllocationCategory
  onSelect: (category: AllocationCategory) => void
}) {
  const categories: AllocationCategory[] = ['Needs', 'Wants', 'Savings']

  return (
    <div className="budget-tabs" role="group" aria-label="Allocation categories">
      {categories.map((category) => (
        <button
          className={`budget-tabs__tab${selected === category ? ' is-selected' : ''}`}
          type="button"
          aria-pressed={selected === category}
          key={category}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

function NeedsAllocation() {
  return (
    <section
      className="budget-needs"
      id="budget-category-panel"
      aria-label="Needs allocation details"
    >
      <div className="budget-needs__summary">
        <div className="budget-needs__identity">
          <span className="budget-needs__icon">
            <img src={budgetCategoryHome} alt="" />
          </span>
          <div>
            <h2>Needs</h2>
            <p>Rent, Bills, Groceries</p>
          </div>
        </div>
        <p className="budget-needs__amount">
          <span>EGP</span>
          <strong>540.16</strong>
        </p>
      </div>
      <div className="budget-needs__progress">
        <div
          className="budget-needs__track"
          role="progressbar"
          aria-label="Needs allocation used"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={40}
        >
          <span />
        </div>
        <div className="budget-needs__remaining">
          <p>EGP 140.16 left</p>
          <p>40%</p>
        </div>
      </div>
    </section>
  )
}

function MonthlySalary() {
  return (
    <a
      className="budget-salary"
      href="/app/split-my-salary"
      aria-label="Manage monthly salary allocation"
    >
      <p>Monthly Salary</p>
      <p className="budget-salary__amount">
        <span>EGP</span>
        <strong>18,540.16</strong>
      </p>
      <div className="budget-salary__timing">
        <span>Received Oct 27</span>
        <strong>25 days left</strong>
      </div>
    </a>
  )
}

export default function BudgetScreen() {
  const [selectedCategory, setSelectedCategory] = useState<AllocationCategory>('Needs')

  return (
    <main className="dashboard-page dashboard-budget" data-node-id="96:748">
      <DeviceStatusBar variant="budget" />
      <DashboardHeader variant="budget" />
      <MonthlySalary />
      <section className="budget-allocation" aria-labelledby="budget-allocation-title">
        <h1 id="budget-allocation-title">Auto Allocation</h1>
        <AllocationChart />
        <img className="budget-divider" src={budgetDivider} alt="" aria-hidden="true" />
        <AllocationTabs selected={selectedCategory} onSelect={setSelectedCategory} />
        <NeedsAllocation />
      </section>
    </main>
  )
}
