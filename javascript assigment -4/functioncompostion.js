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