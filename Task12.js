let student = {
    name: "Gobi",
    age: 23,
    course: "HNDIT",
    city: "Ampara"
};

for (let key in student) {

    console.log("Key: " + key);
    console.log("Value: " + student[key]);
    console.log(key + " : " + student[key]);
}