import express from 'express'
import pedidoRoutes from './routes/pedidoRoutes.js'

const app = express()

app.use(express.json())
app.use('/pedidos', pedidoRoutes)

export default app
