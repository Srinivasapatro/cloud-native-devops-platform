import { useEffect, useState } from "react";
import api from "../services/api";
import StatusCard from "../components/StatusCard";

export default function Dashboard() {
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    api.get("/health")
      .then((response) => setStatus(response.data.status))
      .catch(() => setStatus("Unavailable"));
  }, []);

  return (
    <div className="content">
      <h1>Dashboard</h1>

      <StatusCard
        title="Backend Status"
        value={status}
      />
    </div>
  );
}
