// Shared prototype object
const sessionHandler = {
    role: "guest",

    login: function () {
        return `${this.username} logged in as ${this.role}`;
    },

    logout: function () {
        return `${this.username} logged out`;
    }
};


// Create user1 using sessionHandler as its prototype
const user1 = Object.create(sessionHandler);

user1.username = "arjun";


// Create user2 using sessionHandler as its prototype
const user2 = Object.create(sessionHandler);

user2.username = "sara";
user2.role = "admin";

console.log(user1);
// First login
console.log(user1.login());
console.log(user2.login());


// Change the prototype role
sessionHandler.role = "member";


// Login again
console.log(user1.login());
console.log(user2.login());


// Show properties
console.log(Object.keys(user1));

console.log(
    Object.getOwnPropertyNames(
        Object.getPrototypeOf(user1)
    )
);