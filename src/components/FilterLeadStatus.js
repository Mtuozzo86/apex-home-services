function FilterLeadStatus({ onStatusSelect }) {
  return (
    <select onChange={(e) => onStatusSelect(e.target.value)}>
      <option value="All Statuses">All Statuses</option>
      <option value="New">New</option>
      <option value="Contacted">Contacted</option>
      <option value="Estimate Sent">Estimate Sent</option>
      <option value="Won">Won</option>
      <option value="Lost">Lost</option>
    </select>
  );
}

export default FilterLeadStatus;
