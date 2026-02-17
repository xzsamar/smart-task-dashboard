function TaskCard({ task, tasks, setTasks }) {
  const deleteTask = () => {
    setTasks(tasks.filter((t) => t.id !== task.id));
  };

  const changeStatus = (e) => {
    const updatedTasks = tasks.map((t) =>
      t.id === task.id ? { ...t, status: e.target.value } : t
    );
    setTasks(updatedTasks);
  };

  return (
   <div className="task-card">
  <div className="task-header">
    <h3>{task.title}</h3>
    <span className={`priority ${task.priority}`}>
      {task.priority}
    </span>
  </div>

  <p>{task.description}</p>
  <p className="due-date">Due: {task.dueDate}</p>

  <div className="task-actions">
    <select value={task.status} onChange={changeStatus}>
      <option>To Do</option>
      <option>In Progress</option>
      <option>Completed</option>
    </select>

    <button className="delete-btn" onClick={deleteTask}>
      Delete
    </button>
  </div>
</div>

  );
}

export default TaskCard;
