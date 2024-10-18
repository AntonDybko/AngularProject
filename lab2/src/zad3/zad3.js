"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Developer_1 = require("./Developer");
const Manager_1 = require("./Manager");
function printEmployeeDetails(employee) {
    console.log(employee.getDetails());
}
const dev = new Developer_1.Developer("Anton", 5000, ["java script", "java"]);
const manager = new Manager_1.Manager("Anton", 5000, "UG");
printEmployeeDetails(dev);
printEmployeeDetails(manager);
