async function fetchWithRetries(url, retries) {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url);
    
            if (response.status !== 200) {
                throw new Error(`Request failed with status ${response.status}`);
            }
    
            return response.json();
        } catch (error) {
            console.log(error);
            
            if (i === retries - 1) {
                throw new Error(`Failed to fetch data after ${retries} attempts`);
            }
        }
    }
}

fetchWithRetries('https://api.github.com/users/mralexgray/repos', 3)
  .then(data => console.log(data))
  .catch(error => console.error(error));