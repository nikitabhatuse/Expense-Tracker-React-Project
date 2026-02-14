import { useState, useEffect } from "react";

import Balance from "./components/Balance";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

function App() {
  // Transactions State (from localStorage)
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  // Filter State
  const [filter, setFilter] = useState("all");

  // Calculations
  const income = transactions
    .filter((txn) => txn.type === "income")
    .reduce((total, txn) => total + txn.amount, 0);

  const expense = transactions
    .filter((txn) => txn.type === "expense")
    .reduce((total, txn) => total + txn.amount, 0);

  const balance = income - expense;

  // Filtered Transactions
  const filteredTransactions =
    filter === "all"
      ? transactions
      : transactions.filter((txn) => txn.type === filter);

  // Add Transaction
  const addTransaction = (transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
  };

  // Delete Transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((txn) => txn.id !== id));
  };

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      {/* Balance */}
      <Balance income={income} expense={expense} balance={balance} />

      {/* Add Transaction */}
      <TransactionForm onAdd={addTransaction} />

      {/* Filters */}
      <div style={{ margin: "10px 0" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("income")}>Income</button>
        <button onClick={() => setFilter("expense")}>Expense</button>
      </div>

      {/* Transaction List */}
      <TransactionList
        transactions={filteredTransactions}
        onDelete={deleteTransaction}
      />
    </div>
  );
}

export default App;
