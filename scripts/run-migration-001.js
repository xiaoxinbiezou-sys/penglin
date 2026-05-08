/**
 * 在 RDS 上执行 db/migrations/001_site_read_model.sql
 * 用法：在仓库根目录 node scripts/run-migration-001.js
 * 环境变量（可选）：MYSQL_HOST MYSQL_USER MYSQL_PASSWORD MYSQL_DATABASE
 */
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

const defaults = {
  host:
    process.env.MYSQL_HOST ||
    "rm-2zez9xe1x0256m89w9o.mysql.rds.aliyuncs.com",
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER || "data_write",
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DATABASE || "penglin",
};

async function main() {
  if (!defaults.password) {
    console.error("缺少 MYSQL_PASSWORD 或未在脚本中配置密码。");
    process.exit(1);
  }
  const sqlPath = path.join(__dirname, "..", "db", "migrations", "001_site_read_model.sql");
  const sql = fs.readFileSync(sqlPath, "utf8");

  const conn = await mysql.createConnection({
    ...defaults,
    multipleStatements: true,
    connectTimeout: 20000,
  });

  console.log("已连接:", defaults.host, "库:", defaults.database);
  try {
    await conn.query(sql);
    console.log("迁移 001 执行完成。");
    const [tables] = await conn.query(
      `SELECT TABLE_NAME FROM information_schema.TABLES
       WHERE TABLE_SCHEMA = DATABASE()
         AND (TABLE_NAME LIKE 'site_%' OR TABLE_NAME IN ('dim_site_category','dim_region')
              OR TABLE_NAME LIKE 'map_%')
       ORDER BY TABLE_NAME`
    );
    console.log("相关表:", tables.map((r) => r.TABLE_NAME).join(", "));
  } catch (e) {
    console.error("执行失败:", e.code, e.message);
    if (e.sqlMessage) console.error(e.sqlMessage);
    process.exitCode = 1;
  } finally {
    await conn.end();
  }
}

main();
