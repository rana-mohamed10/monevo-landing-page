import FeatureBlock from './FeatureBlock'

function SmartSalaryAllocation() {
  return (
    <FeatureBlock
      number="01"
      title="Smart Salary Allocation"
      description="Divide your salary into meaningful categories and create a budget that reflects your priorities."
      details={[
        'Start with a monthly salary overview, then set your own needs, wants and savings percentages.',
        'Edit categories as your priorities change. Keep the unallocated balance in sight.',
      ]}
      visual="allocation"
      className="feature-block--wide feature-block--allocation"
    />
  )
}

export default SmartSalaryAllocation
