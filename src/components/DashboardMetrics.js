import "./DashboardMetrics.css";

function DashboardMetrics({ leads }) {
  const totalLeads = leads.length;
  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const wonLeads = leads.filter((lead) => lead.status === "Won").length;
  return (
    <div className="stats-container">
      <div className="stat-card">
        <p>Total Leads: {totalLeads}</p>
      </div>
      <div className="stat-card">
        <p>New Leads: {newLeads}</p>
      </div>
      <div className="stat-card">
        <p>Won Leads: {wonLeads}</p>
      </div>
    </div>
  );
}

export default DashboardMetrics;