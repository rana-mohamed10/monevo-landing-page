import FeatureBlock from './FeatureBlock'

function FinancialAnalytics() {
  return (
    <FeatureBlock
      number="03"
      title="Financial Analytics & Insights"
      description="Understand your spending habits with clear statistics and interactive financial charts."
      details={[
        'See category breakdowns, monthly trends and cash vs digital spending.',
        'Compare months, your average daily spend and your savings rate.',
      ]}
      visual="insights"
    />
  )
}

export default FinancialAnalytics
