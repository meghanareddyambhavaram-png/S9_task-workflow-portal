import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export default function TaskCard({ task }) {
  const { updateStatus } = useContext(TaskContext);

  return (
    <div className={`task-card ${task.status}`}>
      <h4>{task.title}</h4>

      <div className="btn-group">
        <button className="btn-todo" onClick={() => updateStatus(task.id, "todo")}>To Do</button>
        <button className="btn-progress" onClick={() => updateStatus(task.id, "inprogress")}>Progress</button>
        <button className="btn-done" onClick={() => updateStatus(task.id, "done")}>Done</button>
      </div>
    </div>
  );
}