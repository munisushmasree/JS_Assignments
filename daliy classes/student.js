console.time("Execution Time");
const followers = ["Rahul", "Priya", "Ravi", "Anu"];

function notify(index) {
    if (index >= followers.length) return;

    console.log(`${followers[index]}: Tomorrow is a holiday`);

    notify(index + 1);
}

notify(0);
console.timeEnd("Execution Time")

console.time("do-while")
const followers1 = ["Rahul", "Priya", "Ravi", "Anu"];

let i = 0;

do {
    console.log(`${followers1[i]}: Tomorrow is a holiday`);
    i++;
} while (i < followers1.length);
console.timeEnd("do-while");
console.time("filter")
const followers2 = ["Rahul", "Priya", "Ravi"];

followers2.filter(name => {
    console.log(`${name}: Tomorrow is a holiday`);
    return false;
});
console.timeEnd("filter");
console.time("some");
followers2.some(name => {
    console.log(`${name}: Tomorrow is a holiday`);
    return false;
});
console.timeEnd("some");
// followers.every(name => {
//     console.log(`${name}: Tomorrow is a holiday`);
//     return true;
// });