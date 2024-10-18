"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Developer = void 0;
const Employee_1 = require("./Employee");
class Developer extends Employee_1.Employee {
    constructor(name, salary, programmingLanguages) {
        super(name, salary);
        this.programmingLanguages = programmingLanguages;
    }
    getDetails() {
        const { name, salary } = super.getDetails();
        return {
            name: name,
            salary: salary,
            programmingLanguages: this.programmingLanguages
        };
    }
}
exports.Developer = Developer;
