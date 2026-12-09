import ClientInfo from "./ClientInfo"

function CustomerList({customers, onUpdateCustomerAddress}){
    return (
        <>{customers.map(customer => (
            <ClientInfo key={customer.id} customer={customer} onUpdateCustomerAddress={onUpdateCustomerAddress}/>
        ))}</>
    )
}

export default CustomerList