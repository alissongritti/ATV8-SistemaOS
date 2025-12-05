import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import ordemServicoRoutes from './routes/ordemServicoRoutes';

// Carrega variáveis do arquivo .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ordens_servico';

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serve o frontend

// Rotas
app.use('/api', ordemServicoRoutes);

// Conexão com MongoDB
mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Conectado ao MongoDB (ordens_servico)'))
    .catch((err) => console.error('❌ Erro de conexão:', err));

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});