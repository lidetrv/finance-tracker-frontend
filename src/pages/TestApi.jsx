import { useEffect, useState } from "react";
import API from "../api/api";

const TestApi = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    API.get("/transactions")
      .then(res => setTransactions(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Transactions</h1>
      <pre>{JSON.stringify(transactions, null, 2)}</pre>
    </div>
  );
};

export default TestApi;
