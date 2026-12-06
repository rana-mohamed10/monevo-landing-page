import FeatureBlock from './FeatureBlock'

function ExpenseTracking() {
  return (
    <FeatureBlock
      number="02"
      title="Expense Tracking"
      description="Track your cash and digital transactions in one organized place."
      details={[
        'Add income or expenses, assign a category and choose cash or digital.',
        'Search your history and filter transactions to find the details that matter.',
        'A clearer record starts with the everyday: your commute, your weekly shop and everything in between.',
      ]}
      visual="transactions"
      className="feature-block--wide"
    />
  )
}

export default ExpenseTracking
