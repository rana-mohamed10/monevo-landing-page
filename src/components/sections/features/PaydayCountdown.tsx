import FeatureBlock from './FeatureBlock'

function PaydayCountdown() {
  return (
    <FeatureBlock
      number="06"
      title="Payday Countdown"
      description="Know exactly how much money you can spend until your next salary."
      details={[
        'See your available balance, upcoming bills and recommended daily limit.',
        'Keep an estimated remaining balance in sight until payday.',
      ]}
      visual="payday"
    />
  )
}

export default PaydayCountdown
