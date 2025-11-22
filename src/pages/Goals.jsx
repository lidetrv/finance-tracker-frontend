import { useState, useEffect } from "react";
import api from "../services/api";

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/goals")
       .then(res => setGoals(res.data))
       .catch(err => console.log(err))
       .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-6">Loading goals...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Goals</h1>
      
      {goals.length === 0 ? (
        <p>No goals set yet.</p>
      ) : (
        <div className="space-y-3">
          {goals.map((goal) => (
            <div key={goal.id} className="p-4 bg-gray-100 rounded-lg shadow">
              <p><strong>Goal:</strong> {goal.name}</p>
              <p><strong>Target:</strong> ${goal.target_amount}</p>
              <p><strong>Saved:</strong> ${goal.saved_amount || 0}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}