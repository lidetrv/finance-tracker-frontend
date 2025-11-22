import { LineChart, Line, XAxis, Tooltip } from "recharts";

export default function SavingsChart() {
  const data = [
    { month: "Jan", savings: 200 },
    { month: "Feb", savings: 350 },
    { month: "Mar", savings: 500 },
  ];

  return (
    <div className="bg-white p-4 shadow rounded-lg">
      <h2 className="text-xl font-medium mb-2">Savings</h2>

      <LineChart width={300} height={250} data={data}>
        <XAxis dataKey="month" />
        <Tooltip />
        <Line type="monotone" dataKey="savings" stroke="#ff7300" />
      </LineChart>
    </div>
  );
}
