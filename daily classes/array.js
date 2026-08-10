//Array Methods 
// map method 
//map method is used to change every one value no so we use map to do all at time
const prices = [10,23,45,56,23,10];
//10 23 45
//10 23
//10 23 56
//10 23
//10 10 45,56,23,23
//10 10 23 56 45 23
//10 10 23 45 56 23
//10 10 23 45 23 56
//10 10 23 23 45 56
const mapmethod = prices.map((studentvalue) => studentvalue* 30);
//filter method
// filter method is used for one set of value we want to peform for each and every single value want to pefrom so we use filter method
const filtermethod = prices.filter((price)=> price >=30);
//reduce method
// reduce method is used for set of vlaue to be added
const reducemethod = prices.reduce((sum,price)=> sum+price,10);
console.log("10 Percentage added to the price values: ",mapmethod);
console.log("fliter the price greater than or equal to 30 price values:",filtermethod);
console.log("Total sum of the price value:",reducemethod);



// foreach method
//foreach method is used in the array element it gives the vlaue one by one will give
prices.forEach((value)=>{
    console.log("price value:",value);
});

//find method
//find method checks if condition is satify the first value it wont go to the next values that values fails only it will go to another only it take one value
const findmethod = prices.find((value)=> value <30);
console.log(findmethod)
//some method
//some method checks the condition if the condition is satify it comes true or else it come false 
const somemethod = prices.some((value)=> value >30);
console.log(somemethod);

//every method
//every method checks the all the value should satify the condition only it get true either it get false
const allafforable = prices.every((value)=> value<30);
console.log(allafforable);
//includes method
//includes method is used to check whether the value is there or not
console.log(prices.includes(23));
console.log(prices.includes(30));

//reverse method
//const reversed = [...prices].reverse();//[10,23,56,45,23,10]
//const reversed=[prices].reverse();//[[10,23,45,56,23,10]]
const reversed = prices.reverse();//[10,23,56,45,23,10]
console.log(reversed)

//silce method
const firsttwo = prices.slice(-1);
console.log(firsttwo);
//conact method
//conact method is used for the adding the array
const moriepieces =[50,60];
const combined = prices.concat(moriepieces);
console.log(combined);
//sort method
const sorted =prices.sort((a,b)=>a-b);
console.log(sorted)
//join method
console.log(prices.join(","));
console.log(prices.join("-"));