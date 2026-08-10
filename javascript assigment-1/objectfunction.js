console.log("------ Single Line -----");
const singleLine = {
    username:"arjun",
    password:"pass123"
}
console.log(singleLine);

console.log("----- Factory Function ------");
function createUser(username,password){
    return {
        username,
        password,
        login(input) {
            return input === password
        }
    }
}
const users =[
        ["neha","abc123"],
        ["ravi","qwerty"],
        ["sara","hunter2"],
    ]

const newuser = users.map(([username,password])=> createUser(username,password));
console.log(newuser);
console.log(newuser[0].username);
console.log(newuser[0].login("abc123"));
console.log(newuser[1].login("aqw"));



console.log("----Constructor Function -----");
function User(username,password){
    this.username=username;
    this.password=password;
}
User.prototype.login = function (input){
    return input === this.password;
}

const newuser1 = users.map(([username,password])=> new User(username,password));
console.log(newuser1);
const user1 =newuser1[0];
console.log(newuser1[0].login("abc123"));
console.log(
    Object.getPrototypeOf(user1) === User.prototype
);


console.log("---- ES6 Class ----");
class User2{
    constructor(username,password){
        this.username=username;
        this.password=password;
    }
    static isValidUSername(username){
        return username.length >= 4;
    }
}
const newuser2 = users.map(([username,password])=> new User2(username,password));
console.log(newuser2);
const user3 = newuser2[0];
console.log(User2.isValidUSername(user3.username));

// console.log("======= Try & Catch =======");
// class User4{
//     constructor(username,password){
//         this.username=username;
//         this.password=password;
//     }
// }
// try{
//     User4("phani","pra@123")
// }catch(error){
//     console.log(error);
//     console.log(error.message);
// }