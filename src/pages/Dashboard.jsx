// import ExpenseChart from "../Charts/ExpenseChart";
// import IncomeChart from "../Charts/IncomeChart";
// import SavingsChart from "../Charts/SavingsChart";
import ExpenseChart from "../charts/ExpenseChart";
import IncomeChart from "../charts/IncomeChart";
import SavingsChart from "../charts/SavingsChart";

export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-4">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ExpenseChart />
        <IncomeChart />
        <SavingsChart />
      </div>
    </div>
  );
}
