import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export default function Dashboard() {
  const { tasks, loading, error } = useContext(TaskContext);

  if (loading) return <h2 style={{ padding: 20 }}>⏳ Loading dashboard...</h2>;
  if (error) return <h2 style={{ padding: 20, color: "red" }}>{error}</h2>;

  const completed = tasks.filter(t => t.status === "done").length;
  const percent = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="stats">
        <div className="card">
          <h2>Total Tasks</h2>
          <p>{tasks.length}</p>
        </div>

        <div className="card">
          <h2>Completed</h2>
          <p>{completed}</p>
        </div>

        <div className="card">
          <h2>Progress</h2>
          <p>{percent}%</p>
        </div>
      </div>

      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}