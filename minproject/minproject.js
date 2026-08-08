// =============================
// Part 1 - Immutability
// =============================

function deepFreeze(obj, seen = new WeakSet()) {
    if (
        obj === null ||
        typeof obj !== "object" ||
        seen.has(obj)
    ) {
        return obj;
    }

    seen.add(obj);

    Object.freeze(obj);

    for (const key of Object.keys(obj)) {
        deepFreeze(obj[key], seen);
    }

    return obj;
}

function updateIn(obj, path, updater) {
    if (path.length === 0) {
        return updater(obj);
    }

    const [key, ...rest] = path;

    return {
        ...obj,
        [key]: updateIn(obj[key], rest, updater)
    };
}

// =============================
// Part 2 - Composition
// =============================

const pipe =
    (...fns) =>
    (...args) =>
        fns.reduce(
            (value, fn, index) =>
                index === 0
                    ? fn(...args)
                    : fn(value),
            undefined
        );

const compose =
    (...fns) =>
    (...args) =>
        fns.reduceRight(
            (value, fn, index) =>
                index === fns.length - 1
                    ? fn(...args)
                    : fn(value),
            undefined
        );

const tap = fn => value => {
    fn(value);
    return value;
};

// =============================
// Part 3 - Singleton Store
// =============================

class Store {
    static instance;

    constructor() {
        if (Store.instance) {
            throw new Error(
                "Use Store.getInstance()"
            );
        }
    }

    static getInstance() {
        if (!Store.instance) {
            Store.instance = new Store();
        }

        return Store.instance;
    }

    create(reducer, initialState) {
        let state = initialState;

        const listeners = [];

        const getState = () =>
            deepFreeze(structuredClone(state));

        const dispatch = action => {
            deepFreeze(state);

            const newState =
                reducer(state, action);

            state = newState;

            [...listeners].forEach(listener => {
                try {
                    listener(
                        action.type,
                        getState()
                    );
                } catch (err) {
                    console.log(
                        "Subscriber Error:",
                        err.message
                    );
                }
            });
        };

        const subscribe = callback => {
            listeners.push(callback);

            return () => {
                const index =
                    listeners.indexOf(callback);

                if (index > -1) {
                    listeners.splice(index, 1);
                }
            };
        };

        return {
            getState,
            dispatch,
            subscribe
        };
    }
}

// =============================
// Part 4 - Factory
// =============================

function createAction(type) {
    return payload => ({
        type,
        payload
    });
}

const addOrder =
    createAction("ADD");

const removeOrder =
    createAction("REMOVE");

const discountOrder =
    createAction("DISCOUNT");

// =============================
// Part 5 - Decorators
// =============================

function logger(dispatch) {
    return function(action) {
        console.log(
            "Dispatching:",
            action.type
        );

        return dispatch(action);
    };
}

function timer(dispatch) {
    return function(action) {
        const start = Date.now();

        const result = dispatch(action);

        console.log(
            "Time:",
            Date.now() - start,
            "ms"
        );

        return result;
    };
}

function validator(dispatch) {
    return function(action) {
        if (!action.type) {
            throw new Error(
                "Action type missing"
            );
        }

        return dispatch(action);
    };
}

// =============================
// Reducer
// =============================

function orderReducer(state, action) {
    switch (action.type) {
        case "ADD":
            return {
                ...state,
                orders: [
                    ...state.orders,
                    action.payload
                ]
            };

        case "REMOVE":
            return {
                ...state,
                orders: state.orders.filter(
                    order =>
                        order.id !==
                        action.payload
                )
            };

        case "DISCOUNT":
            return {
                ...state,
                discount:
                    state.discount +
                    action.payload
            };

        default:
            return state;
    }
}

// =============================
// App
// =============================

const storeFactory =
    Store.getInstance();

const store = storeFactory.create(
    orderReducer,
    {
        orders: [],
        discount: 0
    }
);

// Subscribers

const unsubscribeCart =
    store.subscribe((event, state) => {
        console.log(
            "Cart UI:",
            state.orders
        );
    });

store.subscribe((event, state) => {
    console.log(
        "Total Orders:",
        state.orders.length
    );
});

store.subscribe((event, state) => {
    console.log(
        "Analytics Event:",
        event
    );
});

// Decorated Dispatch

const dispatch = pipe(
    validator,
    logger,
    timer
)(store.dispatch);

// Actions

dispatch(
    addOrder({
        id: 1,
        item: "Pizza"
    })
);

dispatch(
    addOrder({
        id: 2,
        item: "Burger"
    })
);

dispatch(discountOrder(10));

dispatch(removeOrder(1));

// Unsubscribe Test

unsubscribeCart();

dispatch(
    addOrder({
        id: 3,
        item: "Pasta"
    })
);

// Assertions

console.log(
    "Frozen Snapshot:",
    Object.isFrozen(
        store.getState()
    )
);

console.log(
    "State Private:",
    store.state === undefined
);