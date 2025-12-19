
async function updateUser() {
    const id = '0e995548-9af9-4edc-9ffe-d8b8dc1f70bf';
    const url = `http://127.0.0.1:3000/usuarios/${id}`;
    
    console.log(`Updating user ${id} at ${url}...`);

    try {
        const response = await fetch(url, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ age: 45 })
        });

        console.log(`Response status: ${response.status} ${response.statusText}`);
        
        const text = await response.text();
        console.log('Response body:', text);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
    } catch (error) {
        console.error('Error updating user:', error);
    }
}

updateUser();
