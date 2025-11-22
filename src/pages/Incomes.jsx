import { useState, useEffect } from "react";
import api from "../services/api";

export default function Incomes() {
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(()=> {
    fetchIncomes();
  }, []
  );
  const fetchIncomes = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/incomes");
      setIncomes(response.data);
    } catch (err){
      setError("failed to load incomes: " + (err.response?.data?.message || err.message));
      console.log("Incomes error: ",err);
    } finally {
      setLoading(false);
    }
  };
  // useEffect(() => {
  //   api.get("/incomes")
  //      .then(res => setIncomes(res.data))
  //      .catch(err => console.log(err))
  //      .finally(() => setLoading(false));
  // }, []);

  if (loading) return <div className="p-6">Loading incomes...</div>;
  if (error) return <div className="p-6 text-red-500">Error: {error}</div>
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Incomes</h1>
      
      {incomes.length === 0 ? (
        <p>No income records found.</p>
      ) : (
        <ul className="space-y-3">
          {incomes.map((income) => (
            <li key={income.id} className="p-4 bg-gray-100 rounded-lg shadow">
              <p><strong>Source:</strong> {income.source}</p>
              <p><strong>Amount:</strong> ${income.amount}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}