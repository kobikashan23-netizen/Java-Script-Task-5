let employees = [
    { name: "Gobi", salary: 50000, active: true },
    { name: "Mathu", salary: 40000, active: false },
    { name: "Hithu", salary: 60000, active: true },
    { name: "Aasith", salary: 35000, active: true }
];

let totalExpense = 0;

for (let employee of employees) {

    if (employee.active == false) {
        continue;
    }

    console.log(employee.name + " Salary: " + employee.salary);

    totalExpense = totalExpense + employee.salary;
}
console.log("Total Salary Expense: " + totalExpense);