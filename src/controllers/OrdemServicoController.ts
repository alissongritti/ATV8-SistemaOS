import { Request, Response } from 'express';
import OrdemServico from '../models/OrdemServico';

export class OrdemServicoController {

    // CRIAR
    async criar(req: Request, res: Response) {
        try {
            const novaOS = await OrdemServico.create(req.body);
            res.status(201).json(novaOS);
        } catch (error) {
            res.status(400).json({ mensagem: 'Erro ao criar OS', erro: error });
        }
    }

    // LER (Com filtros avançados)
    async listar(req: Request, res: Response) {
        try {
            // Extrai os filtros da URL (ex: ?status=aberta&prioridade=alta)
            const { titulo, status, prioridade, setor } = req.query;

            // Monta o objeto de filtro dinamicamente
            const filtro: any = {};

            if (titulo) {
                filtro.titulo = { $regex: titulo, $options: 'i' }; // Busca parcial
            }
            if (status) {
                filtro.status = status; // Busca exata
            }
            if (prioridade) {
                filtro.prioridade = prioridade; // Busca exata
            }
            if (setor) {
                filtro.setor = { $regex: setor, $options: 'i' }; // Busca parcial
            }

            const ordens = await OrdemServico.find(filtro).sort({ dataAbertura: -1 }); // Mais recentes primeiro
            res.json(ordens);
        } catch (error) {
            res.status(500).json({ mensagem: 'Erro ao buscar ordens' });
        }
    }

    // ATUALIZAR
    async atualizar(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const osAtualizada = await OrdemServico.findByIdAndUpdate(id, req.body, { new: true });

            if (!osAtualizada) {
                return res.status(404).json({ mensagem: 'Ordem de serviço não encontrada' });
            }

            res.json(osAtualizada);
        } catch (error) {
            res.status(400).json({ mensagem: 'Erro ao atualizar OS' });
        }
    }

    // EXCLUIR
    async excluir(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const osRemovida = await OrdemServico.findByIdAndDelete(id);

            if (!osRemovida) {
                return res.status(404).json({ mensagem: 'Ordem de serviço não encontrada' });
            }

            res.json({ mensagem: 'Ordem excluída com sucesso' });
        } catch (error) {
            res.status(500).json({ mensagem: 'Erro ao excluir OS' });
        }
    }
}