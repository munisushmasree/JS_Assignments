process.on("uncaughtException",(err)=>{
    console.log("Pizza Manger:",err.message);
    console.log("Don't worry well make another pizza");
});
function makePizza(){
    console.log("chef is making pizza...");
    throw new Error("pizza got burned!");
}
console.log("customer placed an order");
makePizza();
console.log("Pizza delivered");