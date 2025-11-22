import { BarChart, Bar, XAxis, Tooltip } from "recharts";

export default function IncomeChart() {
  const data = [
    { month: "Jan", income: 500 },
    { month: "Feb", income: 650 },
    { month: "Mar", income: 700 },
  ];

  return (
    <div className="bg-white p-4 shadow rounded-lg">
      <h2 className="text-xl font-medium mb-2">Income</h2>

      <BarChart width={300} height={250} data={data}>
        <XAxis dataKey="month" />
        <Tooltip />
        <Bar dataKey="income" fill="#8884d8" />
      </BarChart>
    </div>
  );
}
