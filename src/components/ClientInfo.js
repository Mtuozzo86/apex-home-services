function ClientInfo({customer, onUpdateCustomerAddress}) {
    if(customer.status === "Won") console.log(customer.name, "client won")
    
    return(
        <>
        <p>{customer.name}</p>
        <p>{customer.phone}</p>
        <p>{customer.email}</p>
        <p>{customer.service}</p>
        {customer.address && <p>{customer.address}</p>}
        </>
    )
}

export default ClientInfo