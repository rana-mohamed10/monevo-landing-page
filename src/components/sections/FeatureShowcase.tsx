import SectionIntro from '../common/SectionIntro'
import AIFinancialAssistant from './features/AIFinancialAssistant'
import BillsAndReminders from './features/BillsAndReminders'
import ExpenseTracking from './features/ExpenseTracking'
import FinancialAnalytics from './features/FinancialAnalytics'
import PaydayCountdown from './features/PaydayCountdown'
import SavingsGoals from './features/SavingsGoals'
import SmartSalaryAllocation from './features/SmartSalaryAllocation'

function FeatureShowcase() {
  return (
    <section className="section feature-showcase" id="features">
      <div className="container">
        <SectionIntro
          eyebrow="ONE SALARY. EVERY POSSIBILITY."
          title="Take Control of Every Part of Your Financial Life."
          description="From your first paycheck to your next big goal, give every part of your money a little more intention."
          className="feature-showcase__intro"
        />
        <div className="features-grid">
          <SmartSalaryAllocation />
          <ExpenseTracking />
          <FinancialAnalytics />
          <SavingsGoals />
          <BillsAndReminders />
          <PaydayCountdown />
          <AIFinancialAssistant />
        </div>
      </div>
    </section>
  )
}

export default FeatureShowcase
