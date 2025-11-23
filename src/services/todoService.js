import { pool } from '../db/db.js'

export const getTodosService = async () => {
    const { rows } = await pool.query("SELECT * FROM todos")
    return rows;
}

export const createTodoService = async (title) => {
    const { rows } = await pool.query(
        "INSERT INTO todos (title) VALUES ($1) RETURNING *",
        [title]
    );
    return rows[0];
}

export const toggleTodoService = async (id) => {
    const { rows } = await pool.query(
        "UPDATE todos SET completed = NOT completed WHERE id = $1 RETURNING *",
        [id]
    );
    return rows[0];
}

export const deleteTodosService = async (id) => {
    const { rowCount } = await pool.query("DELETE FROM todos WHERE id = $1", [id])
    return rowCount > 0;
}