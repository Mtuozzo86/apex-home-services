function ClientInfo({customer, onUpdateCustomerAddress, isCustomer}) {
    console.log(isCustomer, customer.name)
    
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