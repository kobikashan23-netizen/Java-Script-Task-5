let totalSeats = 40;
let bookedSeats = 0;

for (let i = 1; i <= totalSeats; i++) {

    bookedSeats++;

    console.log("Seat " + bookedSeats + " Booked");

    if (bookedSeats == totalSeats) {

        console.log("Bus is Full");

        break;
    }
}

console.log("Total Booked Seats: " + bookedSeats);