"use strict";
class Account{
    constructor(username){
        this.username = username;
        this._failedAttempts = 0;
        this._isLoggedIn = false;
    }
    login(password,correctPassword){
        if(this._failedAttempts >= 3){
            console.log("Account locked");
            return;
        }
        if(password !== correctPassword){
            this._failedAttempts++;
            console.log("Incorrect password");
            return;
        }    
        this._isLoggedIn = true;
        this._failedAttempts = 0;
        console.log("Login Successfull")
    }
    set failedAttempts(value){
        if (value < 0){
            console.log("Failed attempts cannot be negative");
            return;
        }
        this._failedAttempts = value;
    }
    get status(){
        if(this._failedAttempts >= 3){
            return "Locked";
        }
        if(this._isLoggedIn){
            return "Logged in";
        }
        return "Logged out";
    }
}
const acc = new Account("neha");
//first worng attempt
acc.login("1345","1235");
console.log(acc.status);

//second wrong attempt
acc.login("1456","1244");
console.log(acc.status);

acc.login("123","123");
console.log(acc.status);


try {
    acc.status = "Logged in";
} catch (error) {
    console.log(error.message);
}
console.log(acc.status); 