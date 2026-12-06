import FeatureBlock from './FeatureBlock'

function BillsAndReminders() {
  return (
    <FeatureBlock
      number="05"
      title="Bills & Reminders"
      description="Stay ahead of your recurring payments and never lose track of upcoming bills."
      details={[
        'Keep due dates, recurring schedules and payment states together.',
        'See what is coming up, overdue or already paid.',
      ]}
      visual="bills"
    />
  )
}

export default BillsAndReminders
