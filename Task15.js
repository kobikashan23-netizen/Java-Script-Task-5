let serverStatus = [
    "Online",
    "Online",
    "Online",
    "Warning",
    "Offline",
    "Online"
];

for (let status of serverStatus) {

    console.log("Server Status: " + status);

    if (status == "Offline") {

        console.log("Server Disconnected");

        break;
    }
}