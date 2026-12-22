let products = [
    { name: "Laptop", quantity: 20 },
    { name: "Mouse", quantity: 5 },
    { name: "Keyboard", quantity: 15 },
    { name: "Monitor", quantity: 3 }
];

let totalQuantity = 0;

for (let product of products) {

    console.log(product.name + ": " + product.quantity);

    totalQuantity = totalQuantity + product.quantity;

    if (product.quantity < 10) {
        console.log("Low Stock: " + product.name);
    }
}

console.log("Total Quantity: " + totalQuantity);