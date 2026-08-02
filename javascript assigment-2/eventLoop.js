console.log("A. Station Master starts duty");
setTimeout(() => console.log("B. Late train arrives"), 0);
const announce = setInterval(() => {
  console.log("C. Repeated announcement");
}, 100);
Promise.resolve()
  .then(() => console.log("D. Microtask 1"))
  .then(() => console.log("E. Microtask 2"));
setTimeout(() => {
  console.log("F. Clearing announcements");
  clearInterval(announce);
}, 250);
console.log("G. Station Master ends duty");

//expected output 
// A Station Master starts duty 
// G station master ends duty
// D Microtask 1
// E Microtask 2
// B Late train arrives
// C Repeated announcement
// C Repeated announcement
// F clearing announcements
//first console.log output only will written first // A & G
// second micro task only will run 
//here microtask is .then() inside value will run
// two microtask is there after this task //D & E
// now which time is less that will run // B beacause here time period is Zero 
// after that another one will run //c beacause here time periord less than f so thati t run up to f time period
// after f will run
// here clearinterval is there that whay the setinterval is stopped
