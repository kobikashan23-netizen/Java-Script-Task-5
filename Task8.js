let statuses = [
    "Order Placed",
    "Processing",
    "Packed",
    "Shipped",
    "Out for Delivery",
    "Delivered"
];

for (let status of statuses) {

    console.log("Order Status: " + status);

    if (status == "Delivered") {
        break;
    }
}