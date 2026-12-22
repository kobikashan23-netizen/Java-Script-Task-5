let bookedSeats = [5, 10, 15, 20, 25];

for (let seat = 1; seat <= 50; seat++) {

    if (bookedSeats.includes(seat)) {
        console.log("Seat " + seat + " - Booked");
    }
    else {
        console.log("Seat " + seat + " - Available");
    }
}