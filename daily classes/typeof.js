//typeof method
console.log(typeof 42);
console.log(typeof "hi");
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof []);

class apiError extends Error {}
const err = new apiError("failed");
console.log(err instanceof Error);
console.log(err instanceof apiError);
const arr=[1,2,3[4,5]]
console.log(Array.isArray([]));
console.log(Array.isArray(arr));
console.log(Array.isArray());
console.log(arr instanceof Array);
const arr1= [];
const arr2=(23);
console.log(arr1 instanceof Array);
console.log(arr2 instanceof Array);

function parseApiResult(data){
    if(data instanceof Error){
        throw data;
    }
    if(Array.isArray(data)){
        return data.map(parseApiResult);
    }
    if(data === null || typeof data !== "object"){
        return data;
    }
    return {...data, receivedAt: new Date()};
}
console.log(parseApiResult(25));
console.log(parseApiResult([1, "two",null]));
console.log(parseApiResult({id:1,name:"Aira"}));

