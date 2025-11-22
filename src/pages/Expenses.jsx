import { useState, useEffect } from "react";
import api from "../services/api";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchExpenses();
  }, []);
  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get ("/expenses");
      setExpenses(response.data);
    } catch (err) {
      setError("failed to load expenses: " + (err.response?.data?.message || err.message));
      console.log("Expenses error : ",err);
    }finally{
      setLoading(false);
    }
    };
    
  
  // useEffect(() => {
  //   api.get("/expenses")
  //      .then(res => setExpenses(res.data))
  //      .catch(err => console.log(err));
  // }, []);

  if (loading) return <div className="p-6">Loading expenses...</div>
  if (error) return <div className="p-6 text-red-500">{error}</div>

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Expenses</h1>
  
  {expenses.length === 0 ? (<p> No expenses found. </p>) : 
      (<ul className="space-y-3">
        {expenses.map((item) => (
          <li key={item.id} className="p-4 bg-gray-100 rounded-lg shadow">
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Amount:</strong> ${item.amount}</p>
          </li>
        ))}
      </ul>
  )}
    </div>
  );
}
