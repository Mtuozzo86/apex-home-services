import ClientInfo from "./ClientInfo"

function CustomerList({customers}){
    return (
        <>{customers.map(customer => (
            <ClientInfo key={customer.id} customer={customer}/>
        ))}</>
    )
}

export default CustomerList