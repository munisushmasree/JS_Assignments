const deeplyNested = [1, [2, 3, [4, 5, [6, 7]]]];
const words = ["hello world", "  javascript  rocks", "flat map fun"];
console.log(deeplyNested.flat());
console.log(deeplyNested.flat(3));
const result = words.flatMap(word => 
    word
    .trim()
    .toLowerCase()
    .split(/\s+/)
);
console.log(result);
// flatMap()
const result1 = words.flatMap(word => word.split(" "));

// map().flat()
const result2 = words.map(word => word
    .trim()
    .toLowerCase()
    .split(/\s+/)).flat();

console.log(result1);
console.log(result2);
// map() means "change each item and return a new array."
// flat() means "remove array nesting."
//flatMap() means "transform each item and then remove one level of nesting."