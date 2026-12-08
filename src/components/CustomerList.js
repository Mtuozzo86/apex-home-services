import ClientInfo from "./ClientInfo"

function CustomerList({customers}){
    return (
        <>{customers.map(customer => (
            <ClientInfo customer={customer}/>
        ))}</>
    )
}

export default CustomerList