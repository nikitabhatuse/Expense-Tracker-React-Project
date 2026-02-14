function Balance({ income, expense, balance }) {
  return (
    <div>
      <h2>Balance: ₹{balance}</h2>
      <h3>Income: ₹{income}</h3>
      <h3>Expense: ₹{expense}</h3>
    </div>
  );
}

export default Balance;
