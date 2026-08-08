const dish={
    name:"pizza",
    price:200
}
console.log(dish);
console.log(dish.name);

console.log('-----Factory Function-------');
console.log("we want to add more object we can use factory function")
function createdish(name,price){
    return {name,price}
}
const dishdata = [
    ["pasta",4150],
    ["Ice Cream",50],
    ["maggie",45],
]

const alldishdata=dishdata.map(([sushma,ram])=> createdish(sushma,ram));
console.log(alldishdata);

console.log("----construction function-----");
function disha(name,price){
    this.name=name;
    this.price=price;
}
const dishitems =[
    ["chips",30],
    ["burger",160],
]
const alldishitem=dishitems.map(([name,price])=>new disha(name,price));
console.log(alldishitem);

console.log("-----ES6 module-------");
console.log("This module is used when we use modern method and class declaration and construction function we will use this es6 module");

class dishit{
    constructor(name,price){
        this.name=name;
        this.price=price; 
    }
}
const dishda=[
    ["pasta",120],
    ["noodles",40],
]
const alldishda=dishda.map(([name,price])=> new dishit(name,price));
console.log(alldishda)