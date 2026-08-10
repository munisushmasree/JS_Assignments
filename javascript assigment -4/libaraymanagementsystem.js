// ==========================
// 1. Pure Functions
// ==========================

const library = {
    books: []
};

function addBook(library, book) {
    return {
        ...library,
        books: [...library.books, book]
    };
}

function removeBook(library, id) {
    return {
        ...library,
        books: library.books.filter(book => book.id !== id)
    };
}

function updateQuantity(library, id, quantity) {
    return {
        ...library,
        books: library.books.map(book =>
            book.id === id
                ? { ...book, quantity }
                : book
        )
    };
}

function borrowBook(library, title) {
    return {
        ...library,
        books: library.books.map(book =>
            book.title === title
                ? { ...book, quantity: book.quantity - 1 }
                : book
        )
    };
}

// ==========================
// 2. Function Composition
// ==========================

function trim(text) {
    return text.trim();
}

function lowercase(text) {
    return text.toLowerCase();
}

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function addStatus(title) {
    return {
        title,
        status: "Available"
    };
}

function pipe(...functions) {
    return function(value) {
        return functions.reduce(
            (result, fn) => fn(result),
            value
        );
    };
}

const processBook = pipe(
    trim,
    lowercase,
    capitalize,
    addStatus
);

// ==========================
// 3. Module Pattern
// ==========================

const LibraryFund = (function() {

    let fineAmount = 0;

    return {
        addFine(amount) {
            fineAmount += amount;
        },

        getFine() {
            return fineAmount;
        }
    };

})();

// ==========================
// 4. Singleton Pattern
// ==========================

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

// ==========================
// 5. Observer Pattern
// ==========================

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

// ==========================
// 6. Factory Pattern
// ==========================

function StudentMember(name) {
    return {
        type: "Student",
        name
    };
}

function TeacherMember(name) {
    return {
        type: "Teacher",
        name
    };
}

function GuestMember(name) {
    return {
        type: "Guest",
        name
    };
}

function MemberFactory(type, name) {

    if (type === "student") {
        return StudentMember(name);
    }

    if (type === "teacher") {
        return TeacherMember(name);
    }

    if (type === "guest") {
        return GuestMember(name);
    }
}

// ==========================
// 7. Decorator Pattern
// ==========================

function withExecutionTime(fn) {

    return function(...args) {

        const start = Date.now();

        const result = fn(...args);

        const end = Date.now();

        console.log(
            "Execution Time:",
            end - start,
            "ms"
        );

        return result;
    };
}

// ==========================
// 8. Library Management System
// ==========================

let myLibrary = addBook(library, {
    id: 1,
    title: "JavaScript",
    quantity: 5
});

myLibrary = addBook(myLibrary, {
    id: 2,
    title: "Python",
    quantity: 3
});

console.log("Books:", myLibrary.books);

// Composition

const processedBook =
    processBook("   JAVASCRIPT GUIDE   ");

console.log(processedBook);

// Singleton Logger

const logger = Logger.getInstance();

logger.log("Book Added Successfully");

// Factory

const member =
    MemberFactory("student", "Ravi");

console.log("Member:", member);

// Observer

EventBus.subscribe(() => {
    console.log("Inventory Updated");
});

EventBus.subscribe(() => {
    console.log("Email Sent To Student");
});

EventBus.subscribe(() => {
    console.log("Analytics Recorded");
});

EventBus.publish("BOOK_BORROWED");

// Borrow Book

myLibrary = borrowBook(
    myLibrary,
    "JavaScript"
);

console.log(
    "After Borrowing:",
    myLibrary.books
);

// Module

LibraryFund.addFine(50);

console.log(
    "Fine Amount:",
    LibraryFund.getFine()
);

// Decorator

function issueBook() {
    console.log("Book Issued");
}

const decoratedIssueBook =
    withExecutionTime(issueBook);

decoratedIssueBook();

logger.log("Book Returned");