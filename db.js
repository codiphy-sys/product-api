require('dotenv').config();
const {Pool} = require('pg');

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    ssl: true
});
    host: 'dpg-d7cdi719rddc739l0jt0-a/hilton_london_heathrow_airport_terminal_5',
    port: 5432,
    database: 'hilton_london_heathrow_airport_terminal_5',
    ssl: true
});

pool.on('connect',() => {
    console.log('Connected to the database');
})

pool.on('error', (err) => {
    console.error('Database error:', err);
})

pool .query('SELECT NOW()', (err, res) => {
    if (err) {
        console.error('Error executing query', err.message);
    } else {
        console.log('Database connection successful');
    }
});

async function initializedb() {
    try{
        pool.query(`
            CREATE TABLE IF NOT EXISTS products(
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('Table created successfully');
    } catch (err) {
        console.error('Error initializing database:', err);
    }
}


module.exports = pool;
