function ClientInfo({customer}) {
    return(
        <>
        <p>{customer.name}</p>
        <p>{customer.phone}</p>
        <p>{customer.email}</p>
        <p>{customer.service}</p>
        </>
    )
}

export default ClientInfo