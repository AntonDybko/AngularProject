"use strict";
function processData(name, age, isActive, scores, status) {
    console.log(`Name: [${name}], Status: [${status}].`);
    console.log("Age: ", age >= 18 ? "adult" : "minor");
    const average = scores.reduce((acc, curr) => acc + curr, 0) / scores.length;
    console.log(`Average Score: [${average}].`);
}
processData("Anton", 20, true, [4, 7, 9, 10], "active");
