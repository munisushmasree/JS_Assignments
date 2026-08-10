const emptyQueue = [];
const ticketPrices = [120, 85, 300, 60];
console.log(emptyQueue.every(price => price > 0));
console.log(emptyQueue.some(price => price > 0));
// every method
// if the satify the all condition pass means it come true
//And empty array also gives true
//some method
//if the any one condition satify means it come true
//if empty array wiil come false
const everyfunction = ticketPrices.every(value=>{
    console.log("Every function price: ",value);
    return value  < 250;
});
console.log("Result the every function: ",everyfunction);
// here the when the every function what will do means 
//if any condition fails it terminate there only remaing it ant not check the value

const somefunction = ticketPrices.some(price => {
    console.log("Some function price: ",price)
    return price <= 250;
});
console.log("Result the some function: ",somefunction);
//if any condition true means its terminate the function and it pass the true and cannot check another value
const firstPriceAbove250 = ticketPrices.find(price => price < 250);

console.log("First price above 250:", firstPriceAbove250);
// if find method use it pass one condition in the one loop it terimate the loop and give the value  