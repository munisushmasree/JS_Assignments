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