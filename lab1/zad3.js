const list = [
    {id: 1, amount: 140, status: 'completed'},
    {id: 2, amount: 150, status: 'canceled'},
    {id: 3, amount: 170, status: 'completed'},
    {id: 4, amount: 190, status: 'pending'},
    {id: 5, amount: 240, status: 'completed'}
]

function transformData(list, fun){
    const filteredList = list.filter(x => x.status === "completed");
    const transformedList = filteredList.map(x => fun(x));
    const res =  transformedList.reduce((acc, curr) => {
        return acc + curr.amount;
    }, 0)
    return res;
}

function fun(x) {
    return x.amount * 2;
}
const transformedData = transformData(list, fun);
console.log(transformedData);