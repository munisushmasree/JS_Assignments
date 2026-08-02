const fields = [
  { name: "email", value: "a@b.com", valid: true },
  { name: "age", value: 0, valid: true },
  { name: "password", value: "", valid: false },
];

// 1. Using destructuring inside arrow function parameters

const canSubmit = fields.every(({ valid }) => valid);

const hasErrors = fields.some(({ valid }) => !valid);

const firstInvalid = fields.find(({ valid }) => !valid);

console.log("Can Submit:", canSubmit);
console.log("Has Errors:", hasErrors);

if (firstInvalid) {
  const { name, value } = firstInvalid;
  console.log("First Invalid Field:", name);
  console.log("Value:", value);
}


// 2. Naive check (WRONG)

const naiveCheck = fields.every(({ value }) => value);

console.log("Naive Check:", naiveCheck);

/*
Why does this fail?

JavaScript treats some values as "falsy":

false
0
""
null
undefined
NaN

The age field has value: 0.

Although 0 is a perfectly valid age value in this example,
JavaScript converts 0 to false in a truthy/falsy check.

So:

Boolean(0) === false

Therefore every(({ value }) => value)
returns false even though age.valid is true.

Correct approach:
Use the valid flag instead of checking raw values.
*/

const correctCheck = fields.every(({ valid }) => valid);

console.log("Correct Check:", correctCheck);


// 3. One-liner using find() + destructuring

const { name: firstInvalidName } =
  fields.find(({ valid }) => !valid) || {};

console.log("First Invalid Name:", firstInvalidName);


// 4. Summary object

const summary = {
  canSubmit: fields.every(({ valid }) => valid),

  invalidFieldNames: fields
    .filter(({ valid }) => !valid)
    .map(({ name }) => name)
};

console.log(summary);

/*
Output:

Can Submit: false
Has Errors: true
First Invalid Field: password
Value:

Naive Check: false
Correct Check: false

First Invalid Name: password

{
  canSubmit: false,
  invalidFieldNames: ["password"]
}
*/