import TransactionItem from "./TransactionItem";

function TransactionList({ transactions, onDelete }) {
  return (
    <div>
      <h3>Transaction History</h3>
      <ul>
        {transactions.map((txn) => (
          <TransactionItem
            key={txn.id}
            txn={txn}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;
