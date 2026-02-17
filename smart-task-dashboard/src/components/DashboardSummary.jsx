function DashboardSummary({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = total - completed;

  return (
   <div className="summary">
  <div className="summary-card">
    <h4>Total</h4>
    <p>{total}</p>
  </div>

  <div className="summary-card completed">
    <h4>Completed</h4>
    <p>{completed}</p>
  </div>

  <div className="summary-card pending">
    <h4>Pending</h4>
    <p>{pending}</p>
  </div>
</div>

  );
}

export default DashboardSummary;
