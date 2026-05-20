import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ExpenseChart({ expenses }) {
  const categories = ["Food", "Travel", "Shopping"];

  const data = {
    labels: categories,
    datasets: [
      {
        label: "Expenses",
        data: categories.map((cat) =>
          expenses
            .filter((e) => e.category === cat)
            .reduce((sum, e) => sum + e.amount, 0)
        ),
        backgroundColor: ["red", "blue", "green"],
      },
    ],
  };

  return (
    <div style={{ width: "300px", margin: "auto" }}>
      <h2>Expense Chart 📊</h2>
      <Pie data={data} />
    </div>
  );
}