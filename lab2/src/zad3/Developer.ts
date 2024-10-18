import { Employee } from "./Employee";

export class Developer extends Employee {
    public programmingLanguages: string[];

    constructor(name: string, salary: number, programmingLanguages: string[]){
        super(name, salary);
        this.programmingLanguages = programmingLanguages;
    }

    public getDetails(): any {
        const {name, salary} = super.getDetails();
        return {
            name: name,
            salary: salary,
            programmingLanguages: this.programmingLanguages
        }
    }
}