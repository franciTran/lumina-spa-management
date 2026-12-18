const mysql = require('mysql2/promise');
require('dotenv').config();

let pool = null;

function taoCauHinhDb(coTenDb = true) {
  const cfg = {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4',
  };
  if (coTenDb) {
    cfg.database = process.env.DB_NAME || 'QuanLySpaDB';
  }
  if (process.env.DB_SSL === 'true') {
    cfg.ssl = { rejectUnauthorized: false };
  }
  return cfg;
}

async function getPool() {
  if (!pool) {
    pool = mysql.createPool(taoCauHinhDb(true));
  }
  return pool;
}

async function query(sql, params = []) {
  const activePool = await getPool();
  const [rows] = await activePool.execute(sql, params);
  return rows;
}

async function withTransaction(callback) {
  const activePool = await getPool();
  const conn = await activePool.getConnection();
  try {
    await conn.beginTransaction();
    const result = await callback(conn);
    await conn.commit();
    return result;
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}

module.exports = {
  getPool,
  query,
  withTransaction,
  taoCauHinhDb,
};
