console.log("===== set ======");
const numbers = [1,2,2,4,3,3,4,5,5];
const unquienumbers = new Set(numbers);
console.log("original: ",numbers);
console.log("duplicate: ",unquienumbers);

console.log(" ====== set add method =====");
const fruits = new Set();
fruits.add("Apple");
fruits.add("orange");
fruits.add("grapes");
fruits.add("Apple");
console.log(fruits);

console.log(" ===== set has method ====== ");
console.log(fruits.has("Apple"));
console.log(fruits.has("stwraberry"));

console.log("======= set delete method======");
fruits.delete("Apple");
console.log(fruits);

console.log("====== set size method =======");
console.log(fruits.size);

console.log("===== for loop =====");
const color = new Set(["red","blue","black"]);
for(const colorvalue of color){
    console.log(colorvalue);
}

console.log("===== Map Examples ======");
console.log("===== map methos ======= ");
const marks = new Map();
marks.set("sree",60);
marks.set("phani",70);
console.log(marks);
console.log("====== get method ======");
console.log(marks.get("sree"));
console.log(marks.get("nick"));
console.log("======= has method =======");
console.log(marks.has("sree"));
console.log(marks.has("nick"));
console.log("====== delete method =====");
marks.delete("phani")
console.log(marks);
console.log("====== size method  ======")
console.log(marks.size);