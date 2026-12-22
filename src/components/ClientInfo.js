import { useState } from "react";

function ClientInfo({ customer, onUpdateCustomerAddress, isCustomer }) {
  const [isEditing, setIsEditing] = useState(false);
  const [address, setAddress] = useState(customer.address);

  return (
    <>
      <p>{customer.name}</p>
      <p>{customer.phone}</p>
      <p>{customer.email}</p>
      <p>{customer.service}</p>
      {isCustomer &&
        (isEditing ? (
          <>
            <input
              onChange={(e) => setAddress(e.target.value)}
              value={address}
              type="text"
              placeholder="address"
            />
            <button
              onClick={() => {
                setIsEditing((prev) => !prev)
                setAddress(customer.address)
              }}
            >
              close
            </button>
            <button
              onClick={() => {
                onUpdateCustomerAddress(customer, address);
                setIsEditing(false);
              }}
            >
              save
            </button>
          </>
        ) : (
          <>
            <p>{customer.address}</p>
            <button onClick={() => setIsEditing((prev) => !prev)}>
              edit address
            </button>
          </>
        ))}
    </>
  );
}

export default ClientInfo;
