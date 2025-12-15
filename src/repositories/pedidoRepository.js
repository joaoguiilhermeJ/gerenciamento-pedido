import pool from '../config/database.js'

export async function criarPedido(dados) {
    return pool.query(
        `INSERT INTO pedidos (cliente, produto, quantidade, status)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [dados.cliente, dados.produto, dados.quantidade, dados.status]
    )
}

export async function buscarTodos() {
    return pool.query('SELECT * FROM pedidos')
}

export async function buscarPorId(id) {
    return pool.query(
        'SELECT * FROM pedidos WHERE id = $1',
        [id]
    )
}

export async function atualizarStatus(id, status) {
    return pool.query(
        'UPDATE pedidos SET status = $1 WHERE id = $2 RETURNING *',
        [status, id]
    )
}
