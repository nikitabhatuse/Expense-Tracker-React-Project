
import { useState } from "react";

function TransactionForm({ onAdd }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const submitHandler = () => {
    if (!text || !amount) return;

    onAdd({
      id: Date.now(),
      text,
      amount: +amount,
      type,
    });

    setText("");
    setAmount("");
  };

  return (
    <div>
      <h3>Add New Transaction</h3>

      <input
        type="text"
        placeholder="Enter description"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button onClick={submitHandler}>Add Transaction</button>
    </div>
  );
}

export default TransactionForm;
