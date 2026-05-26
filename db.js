require('dotenv').config();
const mysql = require('mysql2/promise');

const config = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'products_db',
};

let pool;

async function init() {
  try {
    // connect without database to create it if not exists
    const connection = await mysql.createConnection({
      host: config.host,
      user: config.user,
      password: config.password,
      multipleStatements: true,
    });

    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${config.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );
    await connection.end();

    // create pool using database
    pool = mysql.createPool({
      host: config.host,
      user: config.user,
      password: config.password,
      database: config.database,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    // create table if not exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name TEXT NOT NULL,
        price INT NOT NULL,
        stock INT NOT NULL,
        category TEXT
      )
    `);

    return pool;
  } catch (err) {
    console.error('Database initialization failed:', err.message);
    throw err;
  }
}

function getPool() {
  if (!pool) throw new Error('Pool not initialized. Call init() first.');
  return pool;
}

module.exports = { init, getPool };
