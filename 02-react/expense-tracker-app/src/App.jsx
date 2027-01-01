import Dashboard from './components/Dashboard'
import BalanceSummary from './components/BalanceSummary'
import AddTransaction from './components/AddTransaction'
import Transactions from './components/Transactions'
import { useState } from 'react'

function App() {
  const [data, setData] = useState(JSON.parse(localStorage.getItem("Items")) || []);
  return (
    <Dashboard>
      <BalanceSummary />
      <div className="dashboard-grid">
        <AddTransaction data={data} setData={setData} />
        <Transactions data={data} setData={setData} />
      </div>
    </Dashboard>
  )
}

export default App
