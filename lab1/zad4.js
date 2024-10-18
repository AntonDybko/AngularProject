async function processQueue(tasks, maxConcurrent) {
    const results = []; 
    const executing = new Set();
  
    const enqueue = async (task, index) => {
        const promise = task().then(result => {
            results[index] = result;
        })
  
        executing.add(promise);
        promise.finally(() => executing.delete(promise));
    
        if (executing.size = maxConcurrent) {
            await Promise.race(executing);
        }
    }

    for (let i = 0; i < tasks.length; i++) {
        await enqueue(tasks[i], i);
    }
    
    await Promise.all(executing);
    return results;
}

const createTask = (id, delay) => {
    return () => new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Task ${id} completed after ${delay}ms`);
        }, delay)
    })
}

const tasks = [
    createTask(1, 5000),
    createTask(2, 2000),
    createTask(3, 3000),
    createTask(4, 1000),
    createTask(5, 4000),
];

processQueue(tasks, 2).then((results) => {
    console.log(results);
})