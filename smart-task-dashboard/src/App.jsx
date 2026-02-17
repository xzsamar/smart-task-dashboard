import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import DashboardSummary from "./components/DashboardSummary";
import FilterBar from "./components/FilterBar";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");

  // Load from localStorage
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (storedTasks) setTasks(storedTasks);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks =
    filterStatus === "All"
      ? tasks
      : tasks.filter((task) => task.status === filterStatus);

return (
  <div className="app-container">
    <h1 className="main-title">Smart Task Management Dashboard</h1>

    <DashboardSummary tasks={tasks} />
    <TaskForm tasks={tasks} setTasks={setTasks} />
    <FilterBar setFilterStatus={setFilterStatus} />
    <TaskList tasks={filteredTasks} setTasks={setTasks} />
  </div>
);

}

export default App;
