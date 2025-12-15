import * as pedidoService from '../services/pedidoService.js'

export async function criar(req, res){
    try{
        const pedido = await pedidoService.criarPedido(req.body)
        return res.status(201).json(pedido)
    }catch(err){
        return res.status(400).json({ erro: err.message})
    }
}

export async function listar(req, res){
    try {
        const pedidos = await pedidoService.listarPedidos()
        return res.status(200).json(pedidos)
    } catch (err) {
        return res.status(500).json({ erro: err.message })
    }
}

export async function buscar(req, res){
    try {
        const id = Number(req.params.id)
        const pedido = await pedidoService.buscarPedido(id)

        if(!pedido){
            return res.status(404).json({ erro: 'Pedido não encontrado'})
        }

        return res.status(200).json(pedido)
    } catch (err) {
        return res.status(500).json({ erro: err.message })
    }
}

export async function atualizarStatus(req, res){
    try {
        const id = Number(req.params.id)
        const {status} = req.body
        const pedido = await pedidoService.atualizarStatus(id, status)

        if(!pedido){
            return res.status(404).json({ erro: 'Pedido não encontrado'})
        }

        return res.status(200).json(pedido)
    } catch (err) {
        return res.status(500).json({ erro: err.message })
    }
}