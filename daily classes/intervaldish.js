setInterval(() => {
    console.log("set time interval for dish");
}, 1000);
setTimeout(() => {
    console.log("order is served to the customer");
}, 2000);
console.log("Enter restaruent:")
Promise.resolve("pasta")
.then((item)=>{
    console.log("order is received:",item);
    return ("pizza")
})
.then((order)=>{
    console.log("order confirmed :",order);
    console.log("chef picks the order:",order);
    console.log("prepared the item:",order);
    throw new Error("order is delayed");
})
.catch((err)=>{
    console.log("cheif delayed the order",err.message);
})
.finally(()=>{
    console.log("successfully served to customer");
})