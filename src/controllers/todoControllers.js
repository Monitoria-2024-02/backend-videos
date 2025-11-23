import {
    createTodoService,
    deleteTodosService,
    getTodosService,
    toggleTodoService
} from '../services/todoService.js'

export const getTodos = async (_, res) => {
    try {
        const todos = await getTodosService();
        res.status(201).json(todos)
    } catch(err) {
        res.status(500).json({
            error: err.message
        })
    }
}

export const createTodo = async (req, res) => {
    try {
        const { title } = req.body;
        const newTodo = await createTodoService(title);
        res.status(201).json(newTodo);
    } catch(err) {
        res.status(500).json({
            error: err.message
        })
    }
}

export const toggleTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedTodo = await toggleTodoService(id);
        res.status(201).json(updatedTodo);
    } catch(err) {
        res.status(500).json({
            error: err.message
        })
    }
}

export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        await deleteTodosService(id);
        res.status(204).end();
    } catch(err) {
        res.status(500).json({
            error: err.message
        })
    }
}