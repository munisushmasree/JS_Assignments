const orders = [
  { id: 1, amount: 250, status: "paid" },
  { id: 2, amount: 400, status: "pending" },
  { id: 3, amount: 150, status: "paid" },
];

function mymap(arr, fn){
  return arr.reduce((result, item)=>{
    result.push(item);
    return result;
  },[]);
}
function myfilter(arrs,fns){
  return arrs.reduce((results, item)=>{
    if(fns(item)){
      results.push(item);
    }
    return results;
  },[]);
}
const paidorders = myfilter(orders, ord => ord.status === "paid");
const amountorder = mymap(orders,orr=> orr.amount);
const total = amountorder.reduce((sum, value)=> sum+value,0)

console.log("Paid orders: ",paidorders);
console.log("Paid amount : ",amountorder);
console.log("Total: ",total);