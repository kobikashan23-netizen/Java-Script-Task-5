let products = [
    { name: "Laptop", price: 50000, quantity: 1 },
    { name: "Mouse", price: 2000, quantity: 2 },
    { name: "Keyboard", price: 3000, quantity: 1 }
];

let subtotal = 0;

for (let product of products) {

    let totalPrice = product.price * product.quantity;

    console.log(product.name + ": " + totalPrice);

    subtotal = subtotal + totalPrice;
}

let discount = subtotal * 0.10;

let grandTotal = subtotal - discount;

console.log("Subtotal: " + subtotal);
console.log("Discount: " + discount);
console.log("Grand Total: " + grandTotal);