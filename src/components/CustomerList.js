import { useState } from "react";
import ClientInfo from "./ClientInfo";

function CustomerList({ customers, onUpdateCustomerAddress }) {
  const [search, setSearch] = useState("");
  const [sortDirection, setSortDirection] = useState(null);

  let filtered = customers
    .filter((customer) => {
      return (
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase())
      );
    })
    .sort((a, b) => {
      if (sortDirection === "asc") {
        return a.name.localeCompare(b.name);
      } else if (sortDirection === "desc") {
        return b.name.localeCompare(a.name);
      } else if (sortDirection === null) return;
    });

  function handleSearch(e) {
    setSearch(e.target.value);
  }

  return (
    <>
      <div>search customers</div>
      <div>
        <input value={search} type="text" onChange={handleSearch} />
        <button onClick={() => setSearch("")}>clear</button>
      </div>
      {filtered.map((customer) => (
        <ClientInfo
          key={customer.id}
          customer={customer}
          onUpdateCustomerAddress={onUpdateCustomerAddress}
          isCustomer={true}
        />
      ))}
      <div>
        <button onClick={() => setSortDirection("asc")}>asc</button>
        <button onClick={() => setSortDirection("desc")}>desc</button>
        <button onClick={() => setSortDirection(null)}>no sort</button>
      </div>
    </>
  );
}

export default CustomerList;
