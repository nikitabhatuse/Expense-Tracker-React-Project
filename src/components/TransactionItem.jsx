function TransactionItem({ txn, onDelete }) {
  return (
    <li>
      {txn.text} {txn.type === "income" ? "+" : "-"}₹{txn.amount}
      <button
        onClick={() => onDelete(txn.id)}
        style={{ marginLeft: "10px" }}
      >
        ❌
      </button>
    </li>
  );
}

export default TransactionItem;
