"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
const Employee_1 = require("./Employee");
class Manager extends Employee_1.Employee {
    constructor(name, salary, department) {
        super(name, salary);
        this.department = department;
    }
    getDetails() {
        const { name, salary } = super.getDetails();
        return {
            name: name,
            salary: salary,
            department: this.department
        };
    }
}
exports.Manager = Manager;
