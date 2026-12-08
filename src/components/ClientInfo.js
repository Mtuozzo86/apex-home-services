function ClientInfo({customer}) {
    return(
        <>
        <p>{customer.name}</p>
        <p>{customer.phone}</p>
        </>
    )
}

export default ClientInfo