function mergeArrays<T>(t1: T[], t2: T[]): T[] {
    const arr: T[] = [];
    t1.reduce((acc, curr) => {
        acc.push(curr);
        return acc;
    }, arr)
}

const t1 = [1, 4, 8];
const t2 = [5, "sdf", "string"];
console.log(mergeArrays(t1, t2));