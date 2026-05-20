import React from "react";

export default function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div>
      <h2>Expenses List</h2>

      <ul>
        {expenses.map((item) => (
          <li key={item.id} style={{ marginBottom: "10px" }}>
            <b>{item.title}</b> - ₹{item.amount} ({item.category})

            <button
              onClick={() => deleteExpense(item.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}