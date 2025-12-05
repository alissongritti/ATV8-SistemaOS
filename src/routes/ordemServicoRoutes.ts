import { Router } from 'express';
import { OrdemServicoController } from '../controllers/OrdemServicoController';

const router = Router();
const controller = new OrdemServicoController();

router.post('/ordens', controller.criar);
router.get('/ordens', controller.listar);
router.put('/ordens/:id', controller.atualizar);
router.delete('/ordens/:id', controller.excluir);

export default router;