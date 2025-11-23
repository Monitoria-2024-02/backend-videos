import { pool } from "./db.js";

const sql = `
    CREATE TABLE IF NOT EXISTS todos (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        completed BOOLEAN DEFAULT FALSE
    );
`;

const init = async() => {
    await pool.query(sql);
    console.log('Tabela todos criada')
    process.exit();
};

init()