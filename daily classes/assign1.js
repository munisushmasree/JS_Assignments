'use strict';

// ---------- Salary & Tax Constants ----------
const STANDARD_DEDUCTION = 50000; // Standard deduction (New Regime)
const MONTHLY_PF_DEDUCTION = 1800;
const MONTHLY_PT_DEDUCTION = 200;

const WORKING_DAYS_PER_MONTH = 22;
const HOURS_PER_DAY = 8;
const TOTAL_MONTHLY_HOURS = WORKING_DAYS_PER_MONTH * HOURS_PER_DAY;

const CESS_RATE = 0.04;

// New Regime slabs: each slab taxes up to `width` rupees of the income
// that falls in it, at `rate`. Applied in order on the remaining income.
const TAX_SLABS = [
    { width: 300000, rate: 0.00 },
    { width: 300000, rate: 0.05 },
    { width: 300000, rate: 0.10 },
    { width: 300000, rate: 0.15 },
    { width: 300000, rate: 0.20 },
    { width: Infinity, rate: 0.30 },
];

/**
 * Converts an annual CTC into a take-home hourly rate, after New Regime
 * income tax + cess and monthly PF/PT deductions.
 * @param {number} annualSalary
 * @returns {number} hourly take-home salary
 */
function getHourlySalary(annualSalary) {
    const taxableIncome = Math.max(annualSalary - STANDARD_DEDUCTION, 0);

    let tax = 0;
    let remainingIncome = taxableIncome;

    for (const slab of TAX_SLABS) {
        if (remainingIncome <= 0) break;
        const taxedAtThisSlab = Math.min(remainingIncome, slab.width);
        tax += taxedAtThisSlab * slab.rate;
        remainingIncome -= taxedAtThisSlab;
    }

    const totalTax = tax * (1 + CESS_RATE);
    const monthlyTax = totalTax / 12;
    const monthlyGrossSalary = annualSalary / 12;
    const monthlyNetSalary = monthlyGrossSalary - monthlyTax - MONTHLY_PF_DEDUCTION - MONTHLY_PT_DEDUCTION;

    return monthlyNetSalary / TOTAL_MONTHLY_HOURS;
}

// ---------- Employee Data ----------
const employees = [
    { name: 'Satya', salary: 1500000, projectAllocated: false, projectCompletionDate: null },
    { name: 'Rupesh', salary: 1800000, projectAllocated: false, projectCompletionDate: null },
    { name: 'Rupesh', salary: 1800000, projectAllocated: true, projectCompletionDate: '2026/08/10' },
    { name: 'Keerthi', salary: 2800000, projectAllocated: true, projectCompletionDate: '2026/08/20' },
];

// ---------- Total Project Cost for Available Resources ----------
const PROJECT_TIMELINE_IN_MONTHS = 2;

const availableEmployees = employees.filter((employee) => employee.projectAllocated === false);

const totalHourlyRateOfAvailableEmployees = availableEmployees.reduce(
    (total, employee) => total + getHourlySalary(employee.salary),
    0
);

const totalProjectCost =
    totalHourlyRateOfAvailableEmployees * TOTAL_MONTHLY_HOURS * PROJECT_TIMELINE_IN_MONTHS;

console.log(
    `Total project cost for ${PROJECT_TIMELINE_IN_MONTHS} month(s) with ${availableEmployees.length} available resource(s): ${totalProjectCost.toFixed(2)}`
);


greet();

function greet(){
    console.log("hi");
}

const team = {
    name: "Devs",
    regular: function () {
        console.log(this.name);
    },
    arrow: () => {
    console.log(this.name);
}
};

team.regular();
team.arrow();





