async function* issueTickets(count){
    for(let i=1; i<=count; i++){
        await new Promise((resolve)=>{
            setTimeout (resolve, 500)
        })
        yield `Ticket #${i} issued`
    }
}
async function showTicket(){
    for await(const ticket of issueTickets(4)) {
        console.log(ticket)
    }
}
showTicket()

async function maintickect(){
    const ticketss = issueTickets(4);

    const first = await ticketss.next();
    console.log(first);
    const second = await ticketss.next()
    console.log(second)
}
maintickect()