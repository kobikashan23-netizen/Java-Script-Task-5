let marks = [75, 45, 90, 30, 60, 85, 25, 55];

let passCount = 0;
let failCount = 0;

let highest = marks[0];
let lowest = marks[0];

for (let mark of marks) {

    if (mark >= 40) {
        passCount++;
    }
    else {
        failCount++;
    }

    if (mark > highest) {
        highest = mark;
    }

    if (mark < lowest) {
        lowest = mark;
    }
}

console.log("Pass Count: " + passCount);
console.log("Fail Count: " + failCount);
console.log("Highest Marks: " + highest);
console.log("Lowest Marks: " + lowest);