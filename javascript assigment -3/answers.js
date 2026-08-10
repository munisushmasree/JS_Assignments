/*
1. If you destructure { a, b } from null or undefined,
   JavaScript throws a TypeError because null and undefined
   cannot be converted into objects.

   Example:
   const { a, b } = null; // TypeError

   Safe way:
   const { a, b } = obj || {};

   This falls back to an empty object if obj is null or undefined.
*/


/*
2. Yes. Array.prototype.map() skips holes in a sparse array
   just like forEach() does.

   Example:
   const arr = [1, , 3];
   arr.map(x => x * 2);

   The callback is not called for the empty slot.

   One method that does NOT skip holes:
   Array.prototype.includes()
*/


/*
3. arr.sort() on [10, 2, 33, 4] produces:

   [10, 2, 33, 4]

   Why?

   By default, sort() converts elements to strings
   and compares them lexicographically (dictionary order).

   Comparison:
   "10" < "2" < "33" < "4"

   To sort numerically:
   arr.sort((a, b) => a - b);
*/


/*
4. Yes, array destructuring can skip elements.

   Example:

   const [first, , third] = [10, 20, 30];

   first = 10
   third = 30

   The extra comma skips the second element.
*/


/*
5. Yes, includes() can find NaN, while indexOf() cannot.

   Reason:

   includes() uses SameValueZero comparison, where NaN is
   considered equal to NaN.

   indexOf() uses strict equality (===), and
   NaN === NaN is false.

   Example:

   [NaN].includes(NaN); // true
   [NaN].indexOf(NaN);  // -1
*/