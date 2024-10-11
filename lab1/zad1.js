const list = [
    {id: 1, name: "sfsdf", value: 22, active: true},
    {id: 2, name: "xbcbxv", value: 25, active: true},
    {id: 3, name: "gjg", value: 282, active: false},
    {id: 4, name: "ututur", value: 622, active: false},
    {id: 5, name: "zxcba", value: 222, active: true},
]

function processData(list) {
    const sumActive = list.reduce((acc, curr) => 
        curr.active ? acc + curr.value : acc
    , 0)
    const reversed = list.reduce((acc, curr) => {
        curr.name = curr.name.split('').reverse().join("");
        acc.push(curr);
        return acc;
    }, [])
    const maxId = list.reduce((acc, curr) =>
        curr.id > acc ? curr.id : acc
    , 0)
    const sum = list.reduce((acc, curr) => 
        curr.name.length > 3 ? acc + curr.value : acc
    , 0)
    return {
        l1: sumActive,
        l2: reversed,
        l3: maxId,
        l4: sum
    }
}

console.log(processData(list));