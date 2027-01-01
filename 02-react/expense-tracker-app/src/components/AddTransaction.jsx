import '../Styles/AddTransaction.css'
import { useRef, useEffect } from 'react'
function AddTransaction(props) {
  const des = useRef();
  const amnt = useRef();
  const data = props.data;
  const setData = props.setData;
  const type = useRef(0);
  const id = useRef(JSON.parse((localStorage.getItem("Items")) || "[]").reduce((max, item) => Math.max(max, item.id), 0))

  function addData() {
    id.current += 1;
    const description = des.current.value;
    const amount = amnt.current.value;
    let ttype = "";
    if (type.current === -1) {
      ttype = "expense";
    }
    if (type.current === 1) {
      ttype = "income"
    }
    setData([...data, { description: description, amount: amount, type: ttype, id: id.current }])

  }

  useEffect(() => {
    localStorage.setItem("Items", JSON.stringify(data));
  }, [data])

  return (
    <section className="add-transaction-card" aria-label="Add transaction">
      <h2 className="add-transaction-title">Add New Transaction</h2>
      <p className="add-transaction-subtitle">
        Enter a description and amount to record an income or expense.
      </p>

      <form className="add-transaction-form">
        <div className="form-group">
          <label className="form-label" htmlFor="description">
            Description
          </label>
          <input
            className="form-input"
            id="description"
            name="description"
            type="text"
            placeholder="e.g. Grocery shopping, Salary..."
            ref={des}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="amount">
            Amount(in Rs)
          </label>
          <input
            className="form-input"
            id="amount"
            name="amount"
            type="number"
            placeholder="0.00"
            step="0.01"
            ref={amnt}
          />
        </div>

        <div className="form-group">
          <span className="form-label">Type</span>
          <div className="type-selector">
            <label className="type-option">
              <input
                type="radio"
                name="transactionType"
                value="expense"
                onClick={() => type.current = -1}
                defaultChecked
              />
              Expense
            </label>
            <label className="type-option">
              <input
                type="radio"
                name="transactionType"
                value="income"
                onClick={() => type.current = 1} />
              Income
            </label>
          </div>
        </div>

        <button onClick={addData} className="submit-btn" type="button">
          Add Transaction
        </button>
      </form>
    </section>
  )
}

export default AddTransaction
