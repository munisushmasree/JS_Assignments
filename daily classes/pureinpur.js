console.log("======== Pure  Function ==========");
//pure function means the output the parameter how many same value pass output will be same means the function is pure function
//A pure function
//1.same input -> same output
//2. Doesn't  modify anything outside the function
function addingfunction(a,b){
    return a+b;
}
console.log(addingfunction(2,7));
console.log(addingfunction(2,7));

//inpure function
console.log("======== Impure Function =======");
//impure function means the output the parameter how many same value pass output will be change 
//impure function
//uses external data(count), so the output changes
let count = 0;
function addimpure(a,b){
    count++;
    return a+b+count;
}
console.log(addimpure(2,7));
console.log(addimpure(2,7));
console.log(addimpure(2,7));
console.log(addimpure(2,7));

//mutable means if any condition apply means it will change in the original array
console.log("===== Mutable example =====");
let fruits1 = ["Apple","Banana"];
console.log("Before:", fruits1);
fruits1.push("orange");
console.log("After :",fruits1);
console.log("====== Immutable function ======");
let fruits2 = ["Apple", "Banana"];
console.log("original: ",fruits2);
let newfruits= [...fruits2, "orange"];
console.log("original: ",newfruits);
//extpected output
//without dot 
//===== Mutable example =====
//Before: [ 'Apple', 'Banana' ]
//After : [ 'Apple', 'Banana', 'orange' ]
//====== Immutable function ======
//original:  [ 'Apple', 'Banana' ]
//original:  [ [ 'Apple', 'Banana' ], 'orange' ]
//expectedoutput
//===== Mutable example =====
//Before: [ 'Apple', 'Banana' ]
//After : [ 'Apple', 'Banana', 'orange' ]
//====== Immutable function ======
//original:  [ 'Apple', 'Banana' ]
//original:  [ 'Apple', 'Banana', 'orange' ]