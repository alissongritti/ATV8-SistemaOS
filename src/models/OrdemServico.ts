import mongoose, { Schema, Document } from 'mongoose';

export interface IOrdemServico extends Document {
    titulo: string;
    descricao: string;
    dataAbertura: Date;
    status: 'aberta' | 'em andamento' | 'concluída';
    prioridade: 'baixa' | 'média' | 'alta';
    responsavel?: string;
    setor: string;
    prazoEstimado?: Date;
    valor: number;
}

const OrdemServicoSchema: Schema = new Schema({
    titulo: { type: String, required: true },
    descricao: { type: String, required: true },
    dataAbertura: { type: Date, default: Date.now }, // Gerada automaticamente
    status: {
        type: String,
        required: true,
        enum: ['aberta', 'em andamento', 'concluída'],
        default: 'aberta'
    },
    prioridade: {
        type: String,
        required: true,
        enum: ['baixa', 'média', 'alta']
    },
    responsavel: { type: String }, // Opcional
    setor: { type: String, required: true },
    prazoEstimado: { type: Date }, // Opcional
    valor: { type: Number, required: true }
});

export default mongoose.model<IOrdemServico>('OrdemServico', OrdemServicoSchema);