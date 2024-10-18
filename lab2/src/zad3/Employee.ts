export class Employee {
    private name: string;
    private salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }

    public getDetails(): any {
        return {
            name: this.name,
            salary: this.salary
        };
    }
}