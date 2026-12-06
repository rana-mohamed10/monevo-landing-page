import FeatureBlock from './FeatureBlock'

function SavingsGoals() {
  return (
    <FeatureBlock
      number="04"
      title="Savings Goals"
      description="Turn your financial plans into achievable goals and track your progress."
      details={[
        'Set a target, choose a monthly contribution and follow your progress.',
        'Keep more than one goal in view as your priorities change.',
      ]}
      visual="savings"
    />
  )
}

export default SavingsGoals
