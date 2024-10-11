const list = [
    { product: 'A', region: 'North', sales: 100 },
    { product: 'A', region: 'South', sales: 150 },
    { product: 'B', region: 'North', sales: 200 },
    { product: 'B', region: 'South', sales: 250 },
    { product: 'C', region: 'North', sales: 300 },
    { product: 'A', region: 'East', sales: 120 },
    { product: 'D', region: 'North', sales: 100 },
    { product: 'D', region: 'South', sales: 150 },
    { product: 'D', region: 'East', sales: 220 },
]

function fun(list) {
    const regions = list.reduce((acc, curr) => {
        if(!acc.includes(curr.region)) acc.push(curr.region);
        return acc;
    }, []);
    
    const l1 = list.reduce((acc, curr) => {
        const currRegions = list.reduce((acc2, curr2) => {
            if(curr.product === curr2.product && !acc2.includes(curr2.region)) {
                acc2.push(curr2.region)
            }
            return acc2;
        }, [])

        if(currRegions.length === regions.length && !acc.includes(curr.product)) {
            acc.push(curr.product);
        }
        return acc;
    }, []);

    const sum = l1.reduce((acc, curr) => {
        const sumSales = list.reduce((acc2, curr2) => {
            if(curr === curr2.product) acc2 += curr2.sales;
            return acc2;
        }, 0)
        acc.push({
            product: curr,
            sales: sumSales
        })
        return acc;
    }, []);

    const result = sum.sort((a, b) =>
        b.sales - a.sales
    );

    return result;
}

const res = fun(list);
console.log(res);