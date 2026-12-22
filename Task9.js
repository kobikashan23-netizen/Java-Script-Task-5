let fileSizes = [2, 4, 6, 3, 8, 10];

for (let size of fileSizes) {

    if (size > 5) {
        console.log(size + "MB - File Rejected");
    }
    else {
        console.log(size + "MB - File Accepted");
    }
}