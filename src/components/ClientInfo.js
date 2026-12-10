import { useState } from "react";

function ClientInfo({ customer, onUpdateCustomerAddress, isCustomer }) {
  const [isEditing, setIsEditing] = useState(false);
  return (
    <>
      <p>{customer.name}</p>
      <p>{customer.phone}</p>
      <p>{customer.email}</p>
      <p>{customer.service}</p>
      {isCustomer &&
        (isEditing ? (
          <><input type="text" placeholder="address" /><button onClick={() => setIsEditing(prev => !prev)}>close</button></>
          
        ) : (
          <>
            <p>{customer.address}</p>
            <button onClick={() => setIsEditing((prev) => !prev)}>
              edit address
            </button>
          </>
        ))}

      {/* {isCustomer && customer.address.length > 0 ? (
        !isEditing ? <p>{customer.address}</p> : <input type="text" placeholder="address" />
      ) : (
        <button onClick={() => setIsEditing((prev) => !prev)}>
          edit address
        </button>
      )} */}
      {/* {isCustomer && <button onClick={() => setIsEditing(prev => !prev)}>edit address</button>} */}
      {/* {isEditing && <input type="text" placeholder="address" />} */}
    </>
  );
}

export default ClientInfo;
