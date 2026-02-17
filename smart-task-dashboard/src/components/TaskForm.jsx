import { useState } from "react";

function TaskForm({ tasks, setTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      title,
      description,
      priority,
      dueDate,
      status: "To Do",
    };

    setTasks([...tasks, newTask]);

    setTitle("");
    setDescription("");
    setPriority("Low");
    setDueDate("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
  <input placeholder="Title" value={title}
    onChange={(e) => setTitle(e.target.value)} required />

  <input placeholder="Description" value={description}
    onChange={(e) => setDescription(e.target.value)} required />

  <select value={priority}
    onChange={(e) => setPriority(e.target.value)}>
    <option>Low</option>
    <option>Medium</option>
    <option>High</option>
  </select>

  <input type="date" value={dueDate}
    onChange={(e) => setDueDate(e.target.value)} required />

  <button type="submit">Add Task</button>
</form>

  );
}

export default TaskForm;
