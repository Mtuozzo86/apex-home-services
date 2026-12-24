import { useState } from "react";
import ClientInfo from "./ClientInfo";

function CustomerList({ customers, onUpdateCustomerAddress }) {
  const [search, setSearch] = useState("");

  let filtered = customers
    .filter((customer) => {
      return (
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase())
      );
    })
    .sort((a, b) => b.name.localeCompare(a.name));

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
    </>
  );
}

export default CustomerList;
