import '../Styles/BalanceSummary.css'

function BalanceSummary() {
  return (
    <section className="summary-section" aria-label="Balance summary">
      <div className="summary-card summary-card--balance">
        <span className="summary-label">Total Balance</span>
        <p className="summary-amount">$1,850.00</p>
        <span className="summary-note">Available funds</span>
      </div>

      <div className="summary-card summary-card--income">
        <span className="summary-label">Income</span>
        <p className="summary-amount">+$3,200.00</p>
        <span className="summary-note">Total earnings</span>
      </div>

      <div className="summary-card summary-card--expense">
        <span className="summary-label">Expense</span>
        <p className="summary-amount">-$1,350.00</p>
        <span className="summary-note">Total spending</span>
      </div>
    </section>
  )
}

export default BalanceSummary
