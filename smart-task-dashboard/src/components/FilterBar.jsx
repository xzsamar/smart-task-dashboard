function FilterBar({ setFilterStatus }) {
  return (
    <div>
      <h3>Filter Tasks</h3>
      <select onChange={(e) => setFilterStatus(e.target.value)}>
        <option value="All">All</option>
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>
    </div>
  );
}

export default FilterBar;
