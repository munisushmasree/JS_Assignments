console.log(true && false);
console.log(true || false);
console.log(!true);

console.log(0 && "hello");
console.log("hi" && "bye");
console.log(null && expensivecall());

console.log(0 || "default");  //default
console.log("" || null ||"ok"); //"ok" =>skips  falsy one
console.log(false || 0 || "");  //"" -> nothing truthy found, returns


const isLoggedIn = true;
isLoggedIn && console.log("Welcome back"); //"welcome back" gets printed

const isAdmin = false;
isAdmin && console.log("admin panel unlocked");  // noting printed-short-circled