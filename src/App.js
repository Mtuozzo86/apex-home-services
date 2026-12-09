import "./styles.css";
import { useState } from "react";
import initialLeads from "./data/initialLeads";
import LeadsList from "./components/LeadsList";
import LeadForm from "./components/LeadForm";
import SearchLead from "./components/SearchLead";
import FilterLeadStatus from "./components/FilterLeadStatus";
import DashboardMetrics from "./components/DashboardMetrics";
import CustomerList from "./components/CustomerList"

export default function App() {
  const [leads, setLeads] = useState(initialLeads);
  const [selectedLead, setSelectedLead] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [customers, setCustomers] = useState([]);
  console.log(customers);
  function handleAddLead(newLead) {
    setLeads((prev) => [
      { id: crypto.randomUUID(), status: "New", ...newLead },
      ...prev,
    ]);
  }

  function handleDeleteLead(id) {
    setLeads((prev) => prev.filter((lead) => lead.id !== id));
  }

  function handleEditLead(leadToEdit) {
    setSelectedLead(leadToEdit);
  }

  function handleUpdatedLead(updatedLead) {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === updatedLead.id ? updatedLead : lead)),
    );
    setSelectedLead(null);
  }

  function handleUpdateStatus(id, newStatus) {
    //if a lead is set to won, add that object to customers
    if (newStatus === "Won") {
      let newCustomer = leads.find((lead) => lead.id === id);
      if (customers.some((customer) => customer.id === id) === false) {
        setCustomers((prev) => [...prev, { ...newCustomer, address: "" }]);
      }
    }

    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id ? { ...lead, status: newStatus } : lead,
      ),
    );
  }

  function handleSearch(searchedLead) {
    setSearch(searchedLead);
  }

  let filtered = leads.filter(
    (lead) =>
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase()),
  );

  let selectedFilter = filtered.filter((lead) => {
    if (statusFilter === "All Statuses") {
      return true;
    }
    return lead.status === statusFilter;
  });

  function handleLeadStatusFilter(status) {
    setStatusFilter(status);
  }

  function handleUpdateCustomerAddress(customerToEdit){
    const updatedCustomers = customers.map(customer => (
      customer.id === customerToEdit.id ? customerToEdit : customer
    ))
    // setCustomers(updatedCustomers)
    setCustomers(prev => prev.map(customer => (
      customer.id === customerToEdit.id ? customerToEdit : customer
    )))
  }

  return (
    <div className="App">
      <DashboardMetrics leads={leads} />
      <LeadForm
        selectedLead={selectedLead}
        onSubmitLeadForm={handleAddLead}
        onUpdateLead={handleUpdatedLead}
      />

      <SearchLead onSearch={handleSearch} />
      <FilterLeadStatus onStatusSelect={handleLeadStatusFilter} />
      <LeadsList
        onDeleteLead={handleDeleteLead}
        onEditLead={handleEditLead}
        leads={selectedFilter}
        onUpdateStatus={handleUpdateStatus}
      />
      <h4>Customers Won</h4>
      <CustomerList customers={customers}/>
    </div>
  );
}
