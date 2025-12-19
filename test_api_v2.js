import assert from 'assert';
// Removed node-fetch import because it's native in Node v18+

async function runTests() {
    const baseUrl = 'http://localhost:3000/usuarios';
    const uniqueEmail = `test${Date.now()}@example.com`;
    
    console.log('Starting tests...');

    try {
        // 1. Create user
        let res = await fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Test User', age: 25, email: uniqueEmail })
        });
        
        if (res.status !== 201) {
            const error = await res.json();
            throw new Error(`Create failed with status ${res.status}: ${JSON.stringify(error)}`);
        }
        
        const createdUser = await res.json();
        assert.strictEqual(res.status, 201, 'POST status should be 201');
        assert.ok(createdUser.id, 'Created user should have an ID');
        assert.strictEqual(createdUser.email, uniqueEmail);
        console.log('PASS: POST /usuarios');

        // 2. Get all users
        res = await fetch(baseUrl);
        const users = await res.json();
        assert.strictEqual(res.status, 200);
        assert.ok(Array.isArray(users), 'Should return an array');
        assert.ok(users.length > 0, 'Should have at least one user');
        console.log('PASS: GET /usuarios');

        // 3. Get user by ID
        res = await fetch(`${baseUrl}/${createdUser.id}`);
        const fetchedUser = await res.json();
        assert.strictEqual(res.status, 200);
        assert.strictEqual(fetchedUser.id, createdUser.id);
        console.log('PASS: GET /usuarios/:id');

        // 4. Update user
        res = await fetch(`${baseUrl}/${createdUser.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Updated Name' })
        });
        const updatedUser = await res.json();
        assert.strictEqual(res.status, 200);
        assert.strictEqual(updatedUser.name, 'Updated Name');
        console.log('PASS: PUT /usuarios/:id');

        // 5. Delete user
        res = await fetch(`${baseUrl}/${createdUser.id}`, {
            method: 'DELETE'
        });
        assert.strictEqual(res.status, 200);
        console.log('PASS: DELETE /usuarios/:id');

        // 6. Verify deletion
        res = await fetch(`${baseUrl}/${createdUser.id}`);
        assert.strictEqual(res.status, 404);
        console.log('PASS: Verify deletion');

        console.log('All tests passed!');
    } catch (err) {
        console.error('Test failed:', err);
        process.exit(1);
    }
}

runTests();
