import "./DashboardMetrics.css";

function DashboardMetrics({ leads }) {
  const totalLeads = leads.length;
  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const wonLeads = leads.filter((lead) => lead.status === "Won").length;
  return (
    <div className="stats-container">
      <div className="stat-card">
        <p className="stat">
          Total Leads: <span className="stat-number">{totalLeads}</span>
        </p>
      </div>
      <div className="stat-card">
        <p className="stat">
          New Leads: <span className="stat-number">{newLeads}</span>
        </p>
      </div>
      <div className="stat-card">
        <p className="stat">
          Won Leads: <span className="stat-number">{wonLeads}</span>
        </p>
      </div>
    </div>
  );
}

export default DashboardMetrics;
