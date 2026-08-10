console.log("====== Step-3 ========");
console.log("----- Module Pattern --------");
const BankAccount = (function (){
    let balance = 1000;
    return {
        deposit(amount){
            balance+=amount
        },
        withdraw(amounts){
            balance-=amounts
        },
        getBalance(){
            return balance;
        }
    }
})();
console.log("===== Intial Balance =======");
console.log(BankAccount.getBalance());
console.log("======= Deposit Amount =======");
BankAccount.deposit(4500);
console.log(BankAccount.getBalance());
console.log("========= Withdraw Amount ========");
BankAccount.withdraw(2400);
console.log(BankAccount.getBalance());