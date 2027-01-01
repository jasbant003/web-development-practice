import '../Styles/item.css'
export default function Item(props) {
    const data = props.data;
    const id = props.id;
    const setData = props.setData;
    const colourClass = props.colour;
    const type = props.type;
    function deleteData() {
        setData(data.filter(item => item.id != id));
    }
    return (
        <li className="transaction-item" id={colourClass}  >
            <div className="transaction-details">
                <span className="transaction-description">{props.description}</span>
                <span className="transaction-date">Dec 01, 2026</span>
            </div>
            <div className="transaction-right">
                <span className="transaction-amount">
                    {type === "expense" ? <span>-</span> : <span>+</span>}{props.amount}
                </span>
                <button
                    onClick={deleteData}
                    className="transaction-delete-btn"
                    type="button"
                    aria-label="Delete Monthly Salary"
                >
                    ×
                </button>
            </div>
        </li>
    )
}