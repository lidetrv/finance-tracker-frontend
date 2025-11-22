import { PieChart, Pie, Tooltip } from "recharts";

export default function ExpenseChart() {
  const data = [
    { category: "Food", amount: 200 },
    { category: "Transport", amount: 150 },
    { category: "Bills", amount: 300 }
  ];

  return (
    <div className="bg-white p-4 shadow rounded-lg">
      <h2 className="text-xl font-medium mb-2">Expenses</h2>

      <PieChart width={250} height={250}>
        <Pie
          data={data}
          dataKey="amount"
          nameKey="category"
          outerRadius={80}
          fill="#82ca9d"
        />
        <Tooltip />
      </PieChart>
    </div>
  );
}
