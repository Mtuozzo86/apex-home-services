import './DashboardMetrics.css'

function DashboardMetrics({ leads }) {
  const totalLeads = leads.length;
  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const wonLeads = leads.filter((lead) => lead.status === "Won").length;
  return (
    <div className="stats-container">
      <p>Total Leads: {totalLeads}</p>
      <p>New Leads: {newLeads}</p>
      <p>Won Leads: {wonLeads}</p>
    </div>
  );
}

export default DashboardMetrics;
