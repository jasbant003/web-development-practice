import '../Styles/Dashboard.css'
function Dashboard({ children }) {
  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Expense Tracker</h1>
          <p className="dashboard-subtitle">
            Keep track of your income, expenses, and overall balance.
          </p>
        </div>
        <span className="dashboard-period">December 2026</span>
      </header>

      <div className="dashboard-content">{children}</div>
    </main>
  )
}

export default Dashboard
