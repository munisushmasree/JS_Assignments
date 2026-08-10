let a=10;
let b=a;
b=20;
console.log(a); // copy-by-value


let obj1 = {score: 10};
let obj2 = obj1;
obj2.score = 20;
console.log(obj1.score); // copy-by-reference