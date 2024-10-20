"use strict";
function mergeArrays(t1, t2) {
    return [...t1, ...t2];
}
const t1 = [1, 4, 8];
const t2 = [5, "sdf", "string"];
console.log(mergeArrays(t1, t2)); //not sure here
