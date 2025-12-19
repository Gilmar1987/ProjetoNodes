import express from 'express';
import userRoutes from './routes.js';
import './database/index.js';

const app = express();
app.use(express.json());

app.use('/usuarios', userRoutes);  

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor online na porta ${PORT}`);
});
