function getNumbers(){
    return [1,2,3,4,5];
}
const Numbers = getNumbers();
console.log(Numbers);
//Generator
function* numbers(){
    yield 1;
    yield 2;
    yield 5;
}
//Genrator returs an iterator
const iter = numbers();

console.log(iter.next());
console.log(iter.next());
console.log(iter.next());
console.log(iter.next());
console.log(iter.next());
