import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskColumn from "../components/TaskColumn";

export default function TaskBoard() {
  const { tasks } = useContext(TaskContext);

  return (
    <div className="board">
      <TaskColumn title="To Do" tasks={tasks.filter(t => t.status === "todo")} />
      <TaskColumn title="In Progress" tasks={tasks.filter(t => t.status === "inprogress")} />
      <TaskColumn title="Done" tasks={tasks.filter(t => t.status === "done")} />
    </div>
  );
}