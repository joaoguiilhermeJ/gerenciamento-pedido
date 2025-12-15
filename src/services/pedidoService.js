import * as pedidoRepository from '../repositories/pedidoRepository.js'

export async function criarPedido(dados) {
    if (dados.quantidade <= 0) {
        throw new Error('Quantidade invalida')
    }

    dados.status = 'recebido'

    const result = await pedidoRepository.criarPedido(dados)
    return result.rows[0]
}

export async function listarPedidos() {
    const result = await pedidoRepository.buscarTodos()
    return result.rows
}

export async function buscarPedido(id) {
    const result = await pedidoRepository.buscarPorId(id)
    return result.rows[0] || null
}

export async function atualizarStatus(id, status) {
    const pedido = await buscarPedido(id)
    if (!pedido) return null

    const result = await pedidoRepository.atualizarStatus(id, status)
    return result.rows[0]
}
