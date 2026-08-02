const defaultDish = {
    speicelLevel:"normal",
    portion:"regular"
}
const customerdish ={
    speicelLevel:"medium",
    portion:"medium"
}
const finaldish=Object.assign({},defaultDish,customerdish);
console.log(finaldish);
Object.freeze(finaldish);
finaldish.speicelLevel="hot";
console.log(finaldish)
console.log(finaldish.speicelLevel);
let keyvalue=Object.keys(finaldish);
console.log(keyvalue);
let value=Object.values(finaldish);
console.log(value);
console.log(Object.entries(finaldish));
console.log(Object.entries(finaldish.speicelLevel));
console.log(Object.entries(finaldish)[1]);
console.log(Object.values(finaldish)[0]);
console.log(Object.keys(finaldish)[0]);
console.log(finaldish);
console.log(Object.entries(finaldish))