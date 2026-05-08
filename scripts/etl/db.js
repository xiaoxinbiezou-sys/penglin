/**
 * ETL 共用数据库连接（环境变量）
 * MYSQL_HOST / MYSQL_PORT / MYSQL_USER / MYSQL_PASSWORD / MYSQL_DATABASE
 */
const mysql = require("mysql2/promise");

function getPoolConfig() {
  const password = process.env.MYSQL_PASSWORD || "";
  if (!password) {
    throw new Error("请设置环境变量 MYSQL_PASSWORD");
  }
  return {
    host:
      process.env.MYSQL_HOST ||
      "rm-2zez9xe1x0256m89w9o.mysql.rds.aliyuncs.com",
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER || "data_write",
    password,
    database: process.env.MYSQL_DATABASE || "penglin",
    waitForConnections: true,
    connectionLimit: Number(process.env.MYSQL_POOL || 5),
    connectTimeout: 20000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
  };
}

let pool;

async function getPool() {
  if (!pool) {
    pool = mysql.createPool(getPoolConfig());
  }
  return pool;
}

async function closePool() {
  if (pool) {
    await pool.end();
    pool = undefined;
  }
}

module.exports = { getPool, closePool, getPoolConfig };
