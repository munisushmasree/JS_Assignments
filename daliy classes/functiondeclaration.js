console.log("----- FUNCTION DECLARATION-----");
let a=10;
let b=20;
console.log(greet(a,b));
function greet(a,b){
    console.log("welcome to function declartion");
    return a+b;
}


console.log("----- FUNCTION EXPRESSION ----");
const expressionname = function (a,b){
    console.log("welcome to the function expression");
    return a*b
};
console.log(expressionname(a,b));

console.log("------ ARROW FUNCTION------");
const arrowexpress=()=> "arrow function declared";
console.log(arrowexpress());