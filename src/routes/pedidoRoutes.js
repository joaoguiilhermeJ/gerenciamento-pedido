import { Router } from "express";
import * as pedidoController from '../controllers/pedidoController.js'

const router = Router()

router.post('/', pedidoController.criar)
router.get('/',pedidoController.listar)
router.get('/:id', pedidoController.buscar)
router.put('/:id/status',  pedidoController.atualizarStatus)

export default router