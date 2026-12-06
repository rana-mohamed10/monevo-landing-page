import searchIcon from '../../../assets/figma/features-fi-rr-search-005a0535.svg'
import houseIcon from '../../../assets/figma/features-house-chimney-blank1-db9627e8.svg'
import piggyBankIcon from '../../../assets/figma/features-piggy-bank1-2d255a94.svg'
import wishlistIcon from '../../../assets/figma/features-wishlist-heart1-924d5618.svg'
import sparklesIcon from '../../../assets/figma/features-sparkles-06a6a861.svg'

export type ProductVisualKind =
  | 'allocation'
  | 'transactions'
  | 'insights'
  | 'savings'
  | 'bills'
  | 'payday'
  | 'assistant'

const exampleTransactions = [
  { name: 'Weekly groceries', detail: '28 Oct · Needs · Digital', amount: '− EGP 850', tone: 'mint' },
  { name: 'Coffee with friends', detail: '28 Oct · Wants · Cash', amount: '− EGP 90', tone: 'sand' },
]

function ProductVisual({ kind }: { kind: ProductVisualKind }) {
  if (kind === 'transactions') {
    return (
      <div className="product-visual product-visual--transactions" aria-hidden="true">
        <div className="app-panel__heading">
          <span>Your transactions</span>
          <span className="panel-filter">October&nbsp;⌄</span>
        </div>
        <div className="app-search"><img src={searchIcon} alt="" width="15" height="15" />Search your history</div>
        <div className="transaction-tabs"><b>All</b><span>Cash</span><span>Digital</span></div>
        <div className="product-list">
          <div className="product-list__row">
            <span className="product-list__icon">S</span>
            <span><strong>Salary-Factory</strong><small>27 Oct · Income · Digital</small></span>
            <b className="amount-positive">+EGP 24,000</b>
          </div>
          {exampleTransactions.map((transaction) => (
            <div className="product-list__row" key={transaction.name}>
              <span className={`product-list__icon product-list__icon--${transaction.tone}`}>
                {transaction.name.charAt(0)}
              </span>
              <span><strong>{transaction.name}</strong><small>{transaction.detail}</small></span>
              <b>{transaction.amount}</b>
            </div>
          ))}
        </div>
        <div className="product-actions">
          <span>+ Add income</span><span>+ Add expense</span>
        </div>
      </div>
    )
  }

  if (kind === 'insights') {
    return (
      <div className="product-visual product-visual--insights" aria-hidden="true">
        <div className="app-panel__heading"><span>Income</span><span>Expenses</span></div>
        <div className="mini-metrics"><strong>EGP 24,000</strong><strong>EGP 16,000</strong></div>
        <div className="mini-bars">
          {[['48%', '36%'], ['64%', '40%'], ['50%', '70%'], ['82%', '58%']].map(([income, expense], index) => (
            <span className="mini-bars__group" key={index}>
              <i style={{ height: income }} /><b style={{ height: expense }} />
            </span>
          ))}
        </div>
        <div className="mini-chart-labels"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span></div>
        <p className="visual-caption">See category breakdowns, monthly trends and cash vs digital spending.</p>
      </div>
    )
  }

  if (kind === 'savings') {
    return (
      <div className="product-visual product-visual--savings" aria-hidden="true">
        <div className="app-panel__heading"><span>2 active goals</span><span className="goal-create">+ Create goal</span></div>
        <div className="goal-panel">
          <span className="goal-icon"><img src={piggyBankIcon} alt="" width="16" height="16" /></span>
          <div className="goal-panel__copy"><strong>Emergency fund</strong><small>Jun 2027</small></div>
          <strong>EGP 12,000 / 30,000</strong>
          <i><b style={{ width: '40%' }} /></i>
          <small>EGP 2,000 monthly contribution</small>
        </div>
        <div className="goal-panel">
          <span className="goal-icon goal-icon--blue"><img src={wishlistIcon} alt="" width="16" height="16" /></span>
          <div className="goal-panel__copy"><strong>New laptop</strong><small>May 2027</small></div>
          <strong>EGP 6,000 / 20,000</strong>
          <i><b style={{ width: '30%' }} /></i>
        </div>
      </div>
    )
  }

  if (kind === 'bills') {
    return (
      <div className="product-visual product-visual--bills" aria-hidden="true">
        <div className="app-panel__heading"><span>Upcoming bills</span><span className="panel-filter">This month&nbsp;⌄</span></div>
        {[
          ['Internet', '03 Nov · Monthly · Reminder 1 day before', 'EGP 400', 'Due soon'],
          ['Electricity', '01 Nov · Monthly', 'EGP 600', 'Overdue'],
          ['Mobile plan', '28 Oct · Monthly', 'EGP 200', 'Paid ✓'],
        ].map(([name, detail, amount, status]) => (
          <div className="bill-row" key={name}>
            <span className="bill-icon"><img src={houseIcon} alt="" width="16" height="16" /></span>
            <span><strong>{name}</strong><small>{detail}</small></span>
            <span className="bill-row__amount"><b>{amount}</b><small>{status}</small></span>
          </div>
        ))}
      </div>
    )
  }

  if (kind === 'payday') {
    return (
      <div className="product-visual product-visual--payday" aria-hidden="true">
        <span className="payday-label">DAYS UNTIL PAYDAY</span>
        <strong className="payday-count">10</strong>
        <span className="payday-rule"><i /></span>
        <div className="payday-stat"><span>Available balance</span><b>EGP 4,000</b></div>
        <div className="payday-stat"><span>Upcoming bills</span><b>EGP 1,000</b></div>
        <div className="payday-stat"><span>Recommended daily limit</span><b>EGP 250</b></div>
        <div className="payday-stat"><span>Estimated remaining balance</span><b>EGP 500</b></div>
      </div>
    )
  }

  if (kind === 'assistant') {
    return (
      <div className="product-visual product-visual--assistant" aria-hidden="true">
        <div className="assistant-panel">
          <div className="assistant-panel__heading">
            <img src={sparklesIcon} alt="" width="20" height="20" />
            <div><strong>A little perspective.</strong><small>Illustrative preview · October summary</small></div>
          </div>
          {[
            ['Spending pattern', 'Dining out is your largest wants category this month.'],
            ['Unusual spending alert', 'A purchase is higher than your usual amount. Review its category.'],
            ['Budget suggestion', 'Consider moving EGP 300 from dining out to your emergency fund.'],
            ['Savings recommendation', 'Review your monthly contribution before setting next month’s budget.'],
          ].map(([heading, copy]) => (
            <div className="assistant-insight" key={heading}>
              <strong>{heading}</strong><span>{copy}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="product-visual product-visual--allocation" aria-hidden="true">
      <div className="app-panel__heading"><span>Split My Salary</span><span className="panel-filter">Monthly&nbsp;⌄</span></div>
      <div className="salary-panel">
        <small>MONTHLY SALARY</small>
        <strong>EGP 18,540.16</strong>
        <span>Set your monthly income and priorities</span>
      </div>
      <div className="allocation-visual-list">
        {[
          ['Needs', '40%', 'Rent, Bills, Groceries', 'green'],
          ['Wants', '20%', 'Clothes, Makeup', 'blue'],
          ['Savings', '25%', 'Budget', 'mint'],
          ['Room to decide.', '15%', 'Remaining unallocated', 'amber'],
        ].map(([name, percent, description, color]) => (
          <div className="allocation-visual-row" key={name}>
            <span className={`allocation-dot allocation-dot--${color}`} />
            <span><strong>{name}</strong><small>{description}</small></span>
            <b>{percent}</b>
          </div>
        ))}
      </div>
      <p className="visual-caption">Adjust percentages with + / − and edit categories with the pencil.</p>
    </div>
  )
}

export default ProductVisual
