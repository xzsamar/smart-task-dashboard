import TaskCard from "./TaskCard";

function TaskList({ tasks, setTasks }) {
  return (
    <div>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} tasks={tasks} setTasks={setTasks} />
      ))}
    </div>
  );
}

export default TaskList;
