import FeatureBlock from './FeatureBlock'

function AIFinancialAssistant() {
  return (
    <FeatureBlock
      number="07"
      title="AI Financial Assistant"
      description="Get personalized insights that help you recognize spending patterns and make smarter financial decisions."
      details={[
        'Review monthly summaries, recognize unusual spending and explore budget suggestions shaped around your spending patterns.',
        'Illustrative suggestions. Not investment advice.',
      ]}
      visual="assistant"
      className="feature-block--wide feature-block--assistant"
    />
  )
}

export default AIFinancialAssistant
