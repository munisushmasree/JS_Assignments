console.log("======= concept examples ========");
console.log("======== Step-1 ========")
console.log("------- Pure Functions & Immutability ------");
const Cart={
    items: [
        {id:1, name:"Pizza", quantity:4},
        {id:2, name:"Pasta", quantity:3},
        {id:3, name:"Maggie", quantity:5}
    ]
}
function addItem(Cart, item){
    return{
        ...Cart,
        items:[...Cart.items, item]
    };
}
const newcart = addItem(Cart,{
    id:4, name:"Pop Corn", quantity:4
});
console.log("Original cart: ",Cart);
console.log("New Cart: ",newcart);
function removeitem(Cart,id){
    return {
        ...Cart,
        items: Cart.items.filter(idvalue => idvalue.id !== id )
    }
}
function updateQuantity(cart, id1, newquantity){
    return {
        ...Cart,
        items: Cart.items.map(value => value.id === id1 ?{...value, quantity:newquantity}:value)
    }
}
const removeitems = removeitem(Cart,3);
console.log("Remove Cart item: ",removeitems);
const updateitem = updateQuantity(Cart,2,7);
console.log("Update Cart item: ",updateitem);
console.log("======= Step - 2 ========");
console.log("------- Function Composition -----")
function removeextraspaces(product){
    return product.trim();
}
function converttolowercase(lower){
    return lower.toLowerCase();
}
function capitalizefirstletter(capital){
    return capital.charAt(0).toUpperCase()+capital.slice(1);
}
function addstatus(text){
    return {
        name: text,
        status:"Available"
    }
}
function pipe(...functions){
    return function(values){
        return functions.reduce((result,fn)=> fn(result),values);
    }

}
const processpiped = pipe(
    removeextraspaces,
    converttolowercase,
    capitalizefirstletter,
    addstatus
);
console.log(processpiped("   GRAPES   "));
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
console.log("======= Step-4 =========");
console.log("-------  Singleton Pattern ------");
const menuitem = (function(){
    let instance;
    function dishitem(){
        return{
            itemno:106,
            dishname:"Pizza",
            quantity:3
        };
    }
    return {
        getInstance(){
            if(!instance){
                instance = dishitem();
            }
            return instance;
        }
    }
})();
const menu1 = menuitem.getInstance();
const menu2 = menuitem.getInstance();
console.log(menu1 === menu2);
console.log(menu1.itemno);//106
console.log(menu2.itemno);//106
menu1.itemno = 109;
//after chaning the itemno the instance will be true because the instance update which objects are allcted for those will be update the value
console.log(menu1 === menu2);
console.log(menu1.itemno);//109
console.log(menu2.itemno);//109
console.log("===== step-5 ======");
console.log("------ Observer / Pub-Sub ------");
const EventBus = {
    subscribers: [],

    subscribe(callback) {
        this.subscribers.push(callback);
    },

    publish(order) {
        this.subscribers.forEach(callback => callback(order));
    }
};

EventBus.subscribe((order) => {
    console.log("Kitchen: Preparing", order);
});

EventBus.subscribe((order) => {
    console.log("Billing: Creating bill for", order);
});

EventBus.subscribe((order) => {
    console.log("Waiter: Serving", order);
});

EventBus.publish("Pizza");
console.log("==== step-6 ====");
console.log("----- Factory Pattern -------");
function StandardRoom(){
    return {
        roomtype: "StandardRoom"
    }
};
function DeluxeRoom(){
    return {
        roomtype: "DeluxeRoom"
    }
}
function SuiteRoom(){
    return {
        roomtype: "SuiteRoom"
    }
}
function RoomFactory(type){
    if (type === "standard") {
        return StandardRoom();
    }

    if (type === "deluxe") {
        return DeluxeRoom();
    }

    if (type === "suite") {
        return SuiteRoom();
    }
}

const room1 = RoomFactory("standard");
const room2 = RoomFactory("deluxe");
const room3 = RoomFactory("suite");

console.log(room1);
console.log(room2);
console.log(room3);
console.log("=== step-7 ===");
console.log("------  Decorator Pattern -----");
function greet(name){
    console.log("Hello", name);
}

function decorator(fn){
    return function(name){
        console.log("Before Function");

        fn(name);

        console.log("After Function");
    };
}

const decoratedGreet = decorator(greet);

decoratedGreet("John");