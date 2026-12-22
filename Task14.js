let tables = [
    "Occupied",
    "Available",
    "Occupied",
    "Available",
    "Available",
    "Occupied"
];

let freeTables = 0;

for (let i = 0; i < tables.length; i++) {

    if (tables[i] == "Available") {

        console.log("Table " + (i + 1) + " - Available");

        freeTables++;
    }
    else {

        console.log("Table " + (i + 1) + " - Occupied");
    }
}

console.log("Free Tables: " + freeTables);