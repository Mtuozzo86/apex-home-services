import { useState } from "react";
import ClientInfo from "./ClientInfo";

function CustomerList({ customers, onUpdateCustomerAddress }) {
  const [search, setSearch] = useState("");
  console.log(customers)
  console.log(search)

  let filtered = customers.filter(customer => {
    return customer.name.toLowerCase().includes(search.toLowerCase()) || customer.email.toLowerCase().includes(search.toLowerCase())
  })

  console.log('filtered: ', filtered)

  function handleSearch(e){
    setSearch(e.target.value)
  }

  return (
    <>
      <div>search customers</div>
      <div><input type="text" onChange={handleSearch}/></div>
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
