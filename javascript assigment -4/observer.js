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