
import assert from 'assert';

async function runTests() {
    const baseUrl = 'http://localhost:3000/usuarios';
    
    console.log('Starting tests...');

    try {
        // 1. Get all users (empty)
        let res = await fetch(baseUrl);
        let data = await res.json();
        assert.strictEqual(res.status, 200, 'Initial GET status should be 200');
        assert.deepStrictEqual(data, [], 'Initial GET should return empty array');
        console.log('PASS: Initial GET /usuarios');

        // 2. Create user
        res = await fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Test User', email: 'test@example.com' })
        });
        const createdUser = await res.json();
        assert.strictEqual(res.status, 201, 'POST status should be 201');
        assert.ok(createdUser.id, 'Created user should have an ID');
        assert.strictEqual(createdUser.name, 'Test User');
        console.log('PASS: POST /usuarios');

        // 3. Get all users (should have 1)
        res = await fetch(baseUrl);
        data = await res.json();
        assert.strictEqual(data.length, 1, 'Should have 1 user');
        assert.strictEqual(data[0].id, createdUser.id);
        console.log('PASS: GET /usuarios after create');

        // 4. Get user by ID
        res = await fetch(`${baseUrl}/${createdUser.id}`);
        data = await res.json();
        assert.strictEqual(res.status, 200, 'GET by ID status should be 200');
        assert.strictEqual(data.id, createdUser.id);
        console.log('PASS: GET /usuarios/:id');

        // 5. Update user
        res = await fetch(`${baseUrl}/${createdUser.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Updated User' })
        });
        data = await res.json();
        assert.strictEqual(res.status, 200, 'PUT status should be 200');
        assert.strictEqual(data.name, 'Updated User');
        assert.strictEqual(data.email, 'test@example.com'); // Email should persist
        console.log('PASS: PUT /usuarios/:id');

        // 6. Delete user
        res = await fetch(`${baseUrl}/${createdUser.id}`, {
            method: 'DELETE'
        });
        assert.strictEqual(res.status, 200, 'DELETE status should be 200');
        console.log('PASS: DELETE /usuarios/:id');

        // 7. Get all users (empty again)
        res = await fetch(baseUrl);
        data = await res.json();
        assert.deepStrictEqual(data, [], 'Final GET should return empty array');
        console.log('PASS: Final GET /usuarios');

        console.log('All tests passed!');
    } catch (err) {
        console.error('Test failed:', err);
        process.exit(1);
    }
}

runTests();
