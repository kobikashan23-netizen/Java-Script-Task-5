let form = {
    name: "Gobi",
    email: "",
    phone: "0771234567",
    address: ""
};

let missingFields = [];

for (let field in form) {

    if (form[field] == "") {

        missingFields.push(field);
    }
}

if (missingFields.length > 0) {

    console.log("Missing Fields:");

    for (let field of missingFields) {
        console.log(field);
    }

}
else {
    console.log("Form Submitted Successfully");
}