/**
 * 数据库结构探查脚本 - 直接以 UTF-8 写入结果文件
 */
const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");

const HOSTS = [
  {
    label: "开发(Dev)",
    host: "rm-2zez9xe1x0256m89w9o.mysql.rds.aliyuncs.com",
  },
];

const USER = "data_write";
const PASSWORD = "BlfiJCrFjNvC35FB";
const PORT = 3306;

const OUT = path.join(__dirname, "db-inspect-result.md");
let buf = [];
function log(s) {
  buf.push(s);
}
function flush() {
  fs.writeFileSync(OUT, buf.join("\n"), { encoding: "utf8" });
}

async function inspect(label, host) {
  log("\n# " + label + " - " + host + ":" + PORT + "\n");
  let conn;
  try {
    conn = await mysql.createConnection({
      host,
      port: PORT,
      user: USER,
      password: PASSWORD,
      connectTimeout: 15000,
    });
    log("[OK] 连接成功\n");
  } catch (e) {
    log("[ERROR] 连接失败: " + e.code + " - " + e.message);
    return;
  }

  try {
    const [dbs] = await conn.query(
      "SELECT SCHEMA_NAME AS db FROM information_schema.SCHEMATA WHERE SCHEMA_NAME NOT IN ('information_schema','mysql','performance_schema','sys')"
    );
    log("## 数据库列表 (" + dbs.length + " 个)");
    dbs.forEach((d) => log("- " + d.db));

    for (const d of dbs) {
      const dbName = d.db;
      log("\n## 数据库: `" + dbName + "`");
      await conn.query("USE `" + dbName + "`");

      const [tables] = await conn.query(
        `SELECT TABLE_NAME, TABLE_COMMENT, TABLE_ROWS, ENGINE
         FROM information_schema.TABLES
         WHERE TABLE_SCHEMA = ?
         ORDER BY TABLE_NAME`,
        [dbName]
      );
      log("**表数量: " + tables.length + "**\n");

      for (const t of tables) {
        log("\n### 表: `" + t.TABLE_NAME + "`");
        log(
          "- 引擎: " +
            t.ENGINE +
            " | 注释: " +
            (t.TABLE_COMMENT || "(无)") +
            " | 估计行数: " +
            t.TABLE_ROWS
        );

        const [cols] = await conn.query(
          `SELECT COLUMN_NAME, COLUMN_TYPE, IS_NULLABLE, COLUMN_KEY, COLUMN_DEFAULT, EXTRA, COLUMN_COMMENT
           FROM information_schema.COLUMNS
           WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?
           ORDER BY ORDINAL_POSITION`,
          [dbName, t.TABLE_NAME]
        );
        log("\n#### 字段 (" + cols.length + ")");
        log("| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |");
        log("|------|------|----|----|------|-------|------|");
        cols.forEach((c) => {
          log(
            "| " +
              c.COLUMN_NAME +
              " | " +
              c.COLUMN_TYPE +
              " | " +
              (c.COLUMN_KEY || "") +
              " | " +
              c.IS_NULLABLE +
              " | " +
              (c.COLUMN_DEFAULT === null ? "" : String(c.COLUMN_DEFAULT)) +
              " | " +
              (c.EXTRA || "") +
              " | " +
              (c.COLUMN_COMMENT || "").replace(/\|/g, "\\|") +
              " |"
          );
        });

        // 索引
        const [idx] = await conn.query(
          `SELECT INDEX_NAME, COLUMN_NAME, NON_UNIQUE, INDEX_TYPE, SEQ_IN_INDEX
           FROM information_schema.STATISTICS
           WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?
           ORDER BY INDEX_NAME, SEQ_IN_INDEX`,
          [dbName, t.TABLE_NAME]
        );
        if (idx.length > 0) {
          const grouped = {};
          idx.forEach((i) => {
            if (!grouped[i.INDEX_NAME])
              grouped[i.INDEX_NAME] = {
                cols: [],
                unique: i.NON_UNIQUE === 0,
                type: i.INDEX_TYPE,
              };
            grouped[i.INDEX_NAME].cols.push(i.COLUMN_NAME);
          });
          log("\n#### 索引");
          Object.entries(grouped).forEach(([k, v]) => {
            log(
              "- `" +
                k +
                "` (" +
                v.cols.join(", ") +
                ") " +
                (v.unique ? "UNIQUE " : "") +
                v.type
            );
          });
        }

        // 精确行数 (设超时5s)
        try {
          const cntPromise = conn.query(
            "SELECT COUNT(*) AS c FROM `" + dbName + "`.`" + t.TABLE_NAME + "`"
          );
          const timeout = new Promise((_, rej) =>
            setTimeout(() => rej(new Error("count_timeout")), 30000)
          );
          const [cnt] = await Promise.race([cntPromise, timeout]);
          log("\n- **精确行数: " + cnt[0].c + "**");
        } catch (e) {
          log("\n- 精确行数: 查询超时/失败");
        }

        // 样例数据
        try {
          const [sample] = await conn.query(
            "SELECT * FROM `" +
              dbName +
              "`.`" +
              t.TABLE_NAME +
              "` LIMIT 2"
          );
          if (sample.length > 0) {
            log("\n#### 样例数据 (前 2 行)");
            sample.forEach((row, i) => {
              const truncated = {};
              Object.entries(row).forEach(([k, v]) => {
                if (typeof v === "string" && v.length > 100)
                  truncated[k] = v.slice(0, 100) + "...";
                else if (Buffer.isBuffer(v))
                  truncated[k] = "<Buffer " + v.length + " bytes>";
                else truncated[k] = v;
              });
              log("```json");
              log(JSON.stringify(truncated, null, 0));
              log("```");
            });
          }
        } catch (e) {
          log("\n样例: (查询失败)");
        }

        flush(); // 每张表完成都立即刷写
      }
    }
  } catch (e) {
    log("[ERROR] " + e.message);
  } finally {
    await conn.end();
    log("\n[关闭] " + label + " 连接已关闭\n");
    flush();
  }
}

(async () => {
  for (const h of HOSTS) {
    await inspect(h.label, h.host);
  }
  log("\n=== 全部探查完成 ===");
  flush();
  process.exit(0);
})();
