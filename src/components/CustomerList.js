import LeadCard from "./LeadCard"

function CustomerList({customers}){
    return (
        <>{customers.map(customer => (
            
            <p>{customer.name}</p>
        ))}</>
    )
}

export default CustomerList