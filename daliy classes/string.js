function reversestring (str) {
    let string = "";
    for (let i = str.length - 1; i >= 0; i--){
        string += str[i];
    }
    return string;
}

console.log(reversestring("welcome to javascript"));



let i=1;

while(i<=10){
    console.log("hello");
    i++;
}

let days = 17;

let weeks = Math.floor(days / 7);
let remainingDays = days % 7;

console.log("Weeks:", weeks);
console.log("Remaining Days:", remainingDays);


function string(str){
    let count=0;
    for (let i=0; i<str.length; i++){
        if(str[i] != " " && (i === 0 || str[i - 1] === " ")){
            count++
        }
    }
    return count
    
}
console.log(string("welcome to javascipt and   it is a programming language") );


let employees = [
    {
    name    : "Satya",
    salary  : 1500000,
    projectAllocated: false
    },
    {
    name    : "Rupesh",
    salary  : 1800000,
    projectAllocated: false
    },
    {
    name    : "Rupesh",
    salary  : 1800000,
    projectAllocated: true,
    projectCompletionDate: "2026/08/10"
    },
    {
    name    : "Keerthi",
    salary  : 2800000,
    projectAllocated: true,
    projectCompletionDate: "2026/08/20"
    },
];

function salaryPerson(employees) {

    for (let i = 0; i < employees.length; i++) {
        if (employees[i].projectAllocated === false) {
            let salary= employees[i].salary;
            let amount = 0
            if (salary<=300000){
                amount += salary;
            }
            else if (salary>=300001 && salary<=600000){
                let tax=salary*0.05;
                amount += salary-tax;
            }
            else if(salary>=600001 && salary<=900000){
                let tax=salary*0.10;
                amount +=salary-tax;
            }
            else if(salary>=900001 && salary<=1200000){
                let tax=salary*0.15;
                amount +=salary-tax;
            }else if(salary>=1200001 && salary<=1500000){
                let tax=salary*0.20;
                amount +=salary-tax;
            }
            else if(salary>=1500001){
                let tax=salary*0.30;
                amount +=salary-tax;
            }
            console.log(amount)
            let pf=1800;
            const PT = 200;
            let month=(amount/12) - pf -PT 
            let days=month/22
            let hour=days/8
            console.log(month);
            console.log(month*2)
            console.log(days.toFixed(2));
            console.log(hour.toFixed(2));
        }
    }

}

salaryPerson(employees);

