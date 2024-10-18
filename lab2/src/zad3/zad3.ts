import { Developer } from "./Developer";
import { Employee } from "./Employee";
import { Manager } from "./Manager";

function printEmployeeDetails(employee: Employee): void {
    console.log(employee.getDetails());
}

const dev = new Developer("Anton", 5000, ["java script", "java"]);
const manager = new Manager("Anton", 5000, "UG");

printEmployeeDetails(dev);
printEmployeeDetails(manager);