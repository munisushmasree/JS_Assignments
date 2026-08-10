const platformArrivals = ["Chennai Exp", "Nellore Local", "Bangalore SF", "Vijayawada Pass"];
function getSortedBoard(trains) {
  return trains.sort();
}
const sortedBoard = getSortedBoard(platformArrivals);
console.log("Sorted board:", sortedBoard);
console.log("Original array:", platformArrivals);
// sorted and original array comes same because we sort in the original array no so that sorted array and original array commes the output same
console.log("====== slice also added in sorting ======")
const platformArrivals2 = ["Chennai Exp", "Nellore Local", "Bangalore SF", "Vijayawada Pass"];
function getSortedBoard2(trains) {
  return trains.slice().sort();
}
const sortedBoard2 = getSortedBoard2(platformArrivals2);
console.log("Sorted board:", sortedBoard2);
console.log("Original array:", platformArrivals2);
console.log("======= reverse also added in sorting ========");
const platformArrivals3 = ["Chennai Exp", "Nellore Local", "Bangalore SF", "Vijayawada Pass"];
function getSortedBoard3(trains) {
  return trains.reverse().sort();
}
const sortedBoard3 = getSortedBoard3(platformArrivals3);
console.log("Sorted board:", sortedBoard3);
console.log("Original array:", platformArrivals3);
console.log("======= concat also added in sorting =========");
const platformArrivals4 = ["Chennai Exp", "Nellore Local", "Bangalore SF", "Vijayawada Pass"];
function getSortedBoard4(trains) {
  return trains.slice().sort();
}
const sortedBoard4 = getSortedBoard4(platformArrivals4);
console.log("Sorted board:", sortedBoard4);
console.log("Original array:", platformArrivals4);
console.log("====== slice opertion =======")
const lastTwoArrivals = platformArrivals.slice(-2);
console.log("Last Two Arrivals:", lastTwoArrivals);
console.log("Original Array:", platformArrivals);
//reverse method
console.log("====== reversed method =======");
const reversed = platformArrivals.reverse();
console.log(reversed);

// --------------------------------------------------
// 3. reverse() experiment
// --------------------------------------------------

const arrivalsCopy = platformArrivals.slice(); // fresh copy

const reversedBoard = arrivalsCopy.reverse();

console.log("Reversed board:", reversedBoard);
console.log("Copy after reverse:", arrivalsCopy);
console.log("Original array:", platformArrivals);

// --------------------------------------------------
// 4. One-liner: last two arrivals safely
// --------------------------------------------------

const lastTwoArrivals = platformArrivals.slice(-2);

console.log("Last two arrivals:", lastTwoArrivals);

