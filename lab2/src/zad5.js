"use strict";
function validateObject(obj, schema) {
    for (const key in schema) {
        if (!(key in obj)) {
            return false;
        }
        const expectedType = schema[key];
        const actualType = typeof obj[key];
        if (actualType !== expectedType) {
            return false;
        }
    }
    return true;
}
const schema = {
    name: "string",
    age: "number",
    verified: "boolean"
};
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
