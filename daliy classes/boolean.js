// //strict mode and non-strict mode == ===
// console.log(1 == '1'); // true
// console.log(1 === '1'); // false

// // boolean false values
// console.log(Boolean(false));//false
// console.log(Boolean(0));//false
// console.log(Boolean(""));//false
// console.log(Boolean(null));//false
// console.log(Boolean(undefined));//false
// console.log(Boolean(NaN));//false

// // boolean true values
// console.log(Boolean([])); // true

//strict method
const dbEmployeeId = 123;
const apiEmployeeId = '123';
console.log(dbEmployeeId == apiEmployeeId); // true
console.log(dbEmployeeId === apiEmployeeId); // false
console.log(Number(apiEmployeeId) === dbEmployeeId); // true

//student marks validation
function validateMarks(marks){
    if(!marks){
        return "Marks are required";
    }
    return "marks accepted";
}
console.log("validate of marks:",validateMarks(0)); // Marks are required
console.log("validate of marks:",validateMarks(85)); // marks accepted

function validateMarksStrict(marks){
    if(marks === undefined || marks === null){
        return "Marks are required";
    }
    return "marks accepted";
}

console.log("validatemarksstrict of marks:",validateMarksStrict());
console.log("validatemarksstrict of marks:",validateMarksStrict(null));
console.log("validatemarksstrict of marks:",validateMarksStrict(0));
