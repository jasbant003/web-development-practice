import '../Styles/item.css'
export default function Item(props) {
    return (
        <li className="transaction-item">
            <div className="transaction-details">
                <span className="transaction-description">{props.description}</span>
                <span className="transaction-date">Dec 01, 2026</span>
            </div>
            <div className="transaction-right">
                <span className="transaction-amount">
                    {props.amount}
                </span>
                <button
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