console.log("====== FOOD DELIVERY SYSTEM =======");
// =========================
// Q1 - Pure Functions
// =========================

const cart = {
    items: []
};

function addItem(cart, item) {
    return {
        ...cart,
        items: [...cart.items, item]
    };
}

function removeItem(cart, id) {
    return {
        ...cart,
        items: cart.items.filter(item => item.id !== id)
    };
}

function updateQuantity(cart, id, quantity) {
    return {
        ...cart,
        items: cart.items.map(item =>
            item.id === id
                ? { ...item, quantity }
                : item
        )
    };
}

// =========================
// Q2 - Composition
// =========================

function trim(name) {
    return name.trim();
}

function lowercase(name) {
    return name.toLowerCase();
}

function capitalize(name) {
    return name.charAt(0).toUpperCase() + name.slice(1);
}

function addStatus(name) {
    return {
        name,
        status: "Available"
    };
}

function pipe(...functions) {
    return function(value) {
        return functions.reduce((result, fn) => fn(result), value);
    };
}

const processProduct = pipe(
    trim,
    lowercase,
    capitalize,
    addStatus
);

// =========================
// Q3 - Module Pattern
// =========================

// const BankAccount = (function() {
//     let balance = 1000;

//     return {
//         deposit(amount) {
//             balance += amount;
//         },

//         withdraw(amount) {
//             balance -= amount;
//         },

//         getBalance() {
//             return balance;
//         }
//     };
// })();

// =========================
// Q4 - Singleton Pattern
// =========================

const Logger = (function() {

    let instance;

    function createLogger() {
        return {
            log(message) {
                console.log("Logger:", message);
            }
        };
    }

    return {
        getInstance() {
            if (!instance) {
                instance = createLogger();
            }

            return instance;
        }
    };

})();

// =========================
// Q5 - Observer Pattern
// =========================

const EventBus = {

    subscribers: [],

    subscribe(callback) {
        this.subscribers.push(callback);
    },

    publish(data) {
        for (const callback of this.subscribers) {
            callback(data);
        }
    }
};

// =========================
// Q6 - Factory Pattern
// =========================

function CreditCardPayment() {
    return {
        pay(amount) {
            console.log(`Credit Card Payment ₹${amount} Successful`);
        }
    };
}

function UPIPayment() {
    return {
        pay(amount) {
            console.log(`UPI Payment ₹${amount} Successful`);
        }
    };
}

function CashPayment() {
    return {
        pay(amount) {
            console.log(`Cash Payment ₹${amount} Successful`);
        }
    };
}

function PaymentFactory(type) {

    if (type === "creditcard") {
        return CreditCardPayment();
    }

    if (type === "upi") {
        return UPIPayment();
    }

    if (type === "cash") {
        return CashPayment();
    }
}

// =========================
// Q7 - Decorator Pattern
// =========================

function withExecutionTime(fn) {

    return function(...args) {

        const start = Date.now();

        const result = fn(...args);

        const end = Date.now();

        console.log(
            `Execution Time: ${end - start} ms`
        );

        return result;
    };
}

// =========================
// Q8 - Food Delivery System
// =========================

let myCart = addItem(cart, {
    id: 1,
    name: "Pizza",
    quantity: 2
});

myCart = addItem(myCart, {
    id: 2,
    name: "Burger",
    quantity: 1
});

console.log("Cart:", myCart);

const product = processProduct("   PIZZA   ");

console.log(product);

const logger = Logger.getInstance();

logger.log("Order #101 Created");

// Factory

const payment = PaymentFactory("upi");

payment.pay(500);

// Observer

EventBus.subscribe(() => {
    console.log("Inventory Updated");
});

EventBus.subscribe(() => {
    console.log("Email Confirmation Sent");
});

EventBus.subscribe(() => {
    console.log("Analytics Recorded");
});

EventBus.publish("ORDER_PLACED");

// Decorator

function processOrder() {
    console.log("Order Processing Completed");
}

const decoratedOrder =
    withExecutionTime(processOrder);

decoratedOrder();

logger.log("Payment Completed");
logger.log("Order Delivered");

console.log("Order ID: 101");
console.log("Total Amount: ₹500");
console.log("Status: Delivered");