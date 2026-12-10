function ClientInfo({ customer, onUpdateCustomerAddress, isCustomer }) {
  return (
    <>
      <p>{customer.name}</p>
      <p>{customer.phone}</p>
      <p>{customer.email}</p>
      <p>{customer.service}</p>
      {isCustomer && customer.address.length > 0 && <p>{customer.address}</p>}
      {isCustomer && <button>edit address</button>}
    </>
  );
}

export default ClientInfo;
