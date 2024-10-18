import { Employee } from "./Employee";


export class Manager extends Employee {
    public department: string;

    constructor(name: string, salary: number, department: string) {
        super(name, salary);
        this.department = department;
    }

    public getDetails(): any { 
        const {name, salary} = super.getDetails();
        return {
            name: name,
            salary: salary,
            department: this.department
        };
    } 
}