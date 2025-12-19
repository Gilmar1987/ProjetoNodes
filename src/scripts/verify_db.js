
import User from '../models/User.js';
import '../database/index.js';

async function listUsers() {
    try {
        // Wait a bit for connection
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        console.log('--- Acessando Banco de Dados ---');
        const users = await User.findAll();
        
        if (users.length === 0) {
            console.log('Nenhum usuário encontrado no banco.');
        } else {
            console.table(users.map(u => u.toJSON()));
        }
        
        process.exit(0);
    } catch (error) {
        console.error('Erro ao ler banco:', error);
        process.exit(1);
    }
}

listUsers();
