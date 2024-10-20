type Schema = {
    [key: string]: string;
};
const schema = {
    name: "string",
    age: "number",
    verified: "boolean"
};
function validateObject<T>(obj: T, schema: Schema): boolean {
    for(const key in schema) {
        if(!(key in obj)) {
            return false;
        }

        const expectedType = schema[key]
        const actualType = typeof (obj as any)[key];

        if (actualType !== expectedType) {
            return false;
        }
    }
    return true;
}

const person1 = {
    name: "Anton",
    age: 30,
    verified: true
};
const person2 = {
    surname: "Dybko",
    age: 30,
    verified: true
};

console.log(validateObject(person1, schema));
console.log(validateObject(person2, schema));