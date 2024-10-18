function processData(name: string, age: number, isActive: boolean, scores: number[], status: 'active' | 'inactive'): void {
    console.log(`Name: [${name}], Status: [${status}].`);
    console.log("Age: ", age >= 18 ? "adult" : "minor");
    const average = scores.reduce((acc, curr) => acc + curr, 0) / scores.length;
    console.log(`Average Score: [${average}].`);
}
processData("Anton", 20, true, [4, 7, 9, 10], "active");
