import express from 'express';
import cors from 'cors';
import todosRoutes from './routes/todoRoutes.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/todos', todosRoutes)

export default app;