/**
 * 刷新 site_enterprise_stats（当天快照）并写入一条 site_update_feed 汇总
 *
 * 环境变量：MYSQL_HOST MYSQL_PORT MYSQL_USER MYSQL_PASSWORD MYSQL_DATABASE
 *
 * 参数：
 *   --no-feed   只刷新统计，不写 site_update_feed
 *
 * 说明：
 * - 先删除「今天」已有 stats 再重算，保证幂等可重复跑
 * - feed 默认对比「昨天 vs 今天」全站 entity_count；若无昨天数据则 delta=今天全量
 */
const { getPool, closePool } = require("./db.js");

function hasFlag(flag) {
  return process.argv.includes(flag);
}

async function main() {
  const noFeed = hasFlag("--no-feed");
  const pool = await getPool();
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    await conn.query(
      "DELETE FROM site_enterprise_stats WHERE stat_date = CURDATE()"
    );

    await conn.query(`
      INSERT INTO site_enterprise_stats (
        stat_date, dimension, site_category_id, province_areaid, city_areaid,
        entity_count, contact_count
      )
      SELECT CURDATE(), 'global', NULL, NULL, NULL,
             COUNT(*), COALESCE(SUM(contact_count), 0)
      FROM site_enterprise
    `);

    await conn.query(`
      INSERT INTO site_enterprise_stats (
        stat_date, dimension, site_category_id, province_areaid, city_areaid,
        entity_count, contact_count
      )
      SELECT CURDATE(), 'category', site_category_id, NULL, NULL,
             COUNT(*), COALESCE(SUM(contact_count), 0)
      FROM site_enterprise
      GROUP BY site_category_id
    `);

    await conn.query(`
      INSERT INTO site_enterprise_stats (
        stat_date, dimension, site_category_id, province_areaid, city_areaid,
        entity_count, contact_count
      )
      SELECT CURDATE(), 'province', NULL, province_areaid, NULL,
             COUNT(*), COALESCE(SUM(contact_count), 0)
      FROM site_enterprise
      WHERE province_areaid IS NOT NULL
      GROUP BY province_areaid
    `);

    await conn.query(`
      INSERT INTO site_enterprise_stats (
        stat_date, dimension, site_category_id, province_areaid, city_areaid,
        entity_count, contact_count
      )
      SELECT CURDATE(), 'city', NULL, NULL, city_areaid,
             COUNT(*), COALESCE(SUM(contact_count), 0)
      FROM site_enterprise
      WHERE city_areaid IS NOT NULL
      GROUP BY city_areaid
    `);

    await conn.query(`
      INSERT INTO site_enterprise_stats (
        stat_date, dimension, site_category_id, province_areaid, city_areaid,
        entity_count, contact_count
      )
      SELECT CURDATE(), 'category_province', site_category_id, province_areaid, NULL,
             COUNT(*), COALESCE(SUM(contact_count), 0)
      FROM site_enterprise
      WHERE site_category_id IS NOT NULL AND province_areaid IS NOT NULL
      GROUP BY site_category_id, province_areaid
    `);

    await conn.query(`
      INSERT INTO site_enterprise_stats (
        stat_date, dimension, site_category_id, province_areaid, city_areaid,
        entity_count, contact_count
      )
      SELECT CURDATE(), 'category_city', site_category_id, province_areaid, city_areaid,
             COUNT(*), COALESCE(SUM(contact_count), 0)
      FROM site_enterprise
      WHERE site_category_id IS NOT NULL AND city_areaid IS NOT NULL
      GROUP BY site_category_id, province_areaid, city_areaid
    `);

    if (!noFeed) {
      const [[todayRow]] = await conn.query(
        `SELECT entity_count, contact_count
         FROM site_enterprise_stats
         WHERE stat_date = CURDATE() AND dimension = 'global'
         LIMIT 1`
      );
      const [[yesterdayRow]] = await conn.query(
        `SELECT entity_count, contact_count
         FROM site_enterprise_stats
         WHERE stat_date = DATE_SUB(CURDATE(), INTERVAL 1 DAY) AND dimension = 'global'
         LIMIT 1`
      );

      const tE = todayRow ? Number(todayRow.entity_count) : 0;
      const tC = todayRow ? Number(todayRow.contact_count) : 0;
      const yE = yesterdayRow ? Number(yesterdayRow.entity_count) : 0;
      const yC = yesterdayRow ? Number(yesterdayRow.contact_count) : 0;

      const dE = tE - yE;
      const dC = tC - yC;

      const summary = `全站快照：企业 ${tE.toLocaleString()} 家（较昨日 ${dE >= 0 ? "+" : ""}${dE}），联系方式 ${tC.toLocaleString()} 条（较昨日 ${dC >= 0 ? "+" : ""}${dC}）`;

      await conn.query(
        `INSERT INTO site_update_feed (
          feed_type, site_category_id, province_areaid,
          delta_entities, delta_contacts, summary, occurred_at
        ) VALUES ('update', NULL, NULL, ?, ?, ?, NOW())`,
        [dE, dC, summary]
      );
    }

    await conn.commit();
    console.log("site_enterprise_stats 已刷新（当天）。");
    if (!noFeed) console.log("site_update_feed 已追加一条全站摘要。");
  } catch (e) {
    await conn.rollback().catch(() => {});
    throw e;
  } finally {
    conn.release();
    await closePool();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
