import '../Styles/Transactions.css'
import Item from '../components/Item.jsx'
function Transactions(props) {
  const data = props.data;
  return (
    <section className="transactions-card" aria-label="Transactions history">
      <div className="transactions-header">
        <h2 className="transactions-title">Transactions(in Rs)</h2>
        <span className="transactions-count">4 items</span>
      </div>

      <ul className="transactions-list">
        {data.map(item => <Item id={item.id} key={item.id} description={item.description} amount={item.amount}
          data={data} setData={props.setData} type={item.type} colour={item.type === "expense" ? "colour-red" : "colour-green"} />)}
      </ul>
    </section>
  )
}

export default Transactions
