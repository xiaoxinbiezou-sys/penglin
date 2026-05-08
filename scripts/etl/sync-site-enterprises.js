/**
 * 将 zb_company / zb_company_contact / company_contacts_info 同步到
 * site_enterprise、site_enterprise_contact
 *
 * 环境变量：MYSQL_HOST MYSQL_PORT MYSQL_USER MYSQL_PASSWORD MYSQL_DATABASE
 *
 * 参数：
 *   --batch=2000        每批处理企业数（zb_company 维度）
 *   --max-loops=50      最多批次数（防止一次跑满全库；调试用小值）
 *   --full              按 zb_company.id 游标全表分批同步（不依赖 last_synced_at，适合首次灌库）
 *   --dry-run           只打印本批将处理的 id 数量，不写库
 *
 * 行业：依赖 map_company_nature_to_site_category（及 SQL 子查询优先级）
 * 地区：本脚本暂不写 province/city（留空），后续可接 zb_data_info  enrichment
 *
 * 用法：
 *   set MYSQL_PASSWORD=*** && node scripts/etl/sync-site-enterprises.js --batch=1000 --max-loops=5
 */
const { getPool, closePool } = require("./db.js");

function parseArg(name, def) {
  const m = process.argv.join(" ").match(new RegExp(`${name}=(\\d+)`));
  return m ? Number(m[1]) : def;
}
function hasFlag(flag) {
  return process.argv.includes(flag);
}

function placeholders(n) {
  return Array(n).fill("?").join(",");
}

/** 增量：未入站或原库更新时间晚于上次同步时间 */
async function fetchIncrementalCompanyIds(pool, batch) {
  const [rows] = await pool.query(
    `SELECT z.id
     FROM zb_company z
     LEFT JOIN site_enterprise s ON s.zb_company_id = z.id
     WHERE s.id IS NULL
        OR COALESCE(z.gmt_update, z.gmt_create, '1970-01-01')
           > COALESCE(s.last_synced_at, '1970-01-01')
     ORDER BY z.id ASC
     LIMIT ?`,
    [batch]
  );
  return rows.map((r) => r.id);
}

/** 全量分批：按主键游标顺序扫描 zb_company */
async function fetchFullScanCompanyIds(pool, batch, cursor) {
  const [rows] = await pool.query(
    `SELECT id FROM zb_company WHERE id > ? ORDER BY id ASC LIMIT ?`,
    [cursor, batch]
  );
  return rows.map((r) => r.id);
}

async function upsertEnterprises(pool, ids) {
  if (ids.length === 0) return 0;
  const ph = placeholders(ids.length);
  const sql = `
    INSERT INTO site_enterprise (
      zb_company_id,
      legal_name,
      site_category_id,
      province_areaid,
      city_areaid,
      contact_count,
      first_seen_at,
      last_synced_at,
      updated_at
    )
    SELECT
      z.id,
      z.company,
      (
        SELECT m.site_category_id
        FROM map_company_nature_to_site_category m
        WHERE (m.first_nature IS NULL OR m.first_nature = z.first_nature)
          AND (m.second_nature IS NULL OR m.second_nature = z.second_nature)
        ORDER BY m.priority DESC, m.id DESC
        LIMIT 1
      ),
      NULL,
      NULL,
      (SELECT COUNT(*) FROM zb_company_contact c WHERE c.company_id = z.id),
      COALESCE(s.first_seen_at, NOW()),
      NOW(),
      COALESCE(z.gmt_update, z.gmt_create, NOW())
    FROM zb_company z
    LEFT JOIN site_enterprise s ON s.zb_company_id = z.id
    WHERE z.id IN (${ph})
    ON DUPLICATE KEY UPDATE
      legal_name = VALUES(legal_name),
      site_category_id = VALUES(site_category_id),
      contact_count = VALUES(contact_count),
      last_synced_at = VALUES(last_synced_at),
      updated_at = GREATEST(
        site_enterprise.updated_at,
        VALUES(updated_at)
      )
  `;
  const [res] = await pool.query(sql, ids);
  return res.affectedRows ?? ids.length;
}

/** zb_company_contact.source：0官网1乙方宝2其他3项目4原有5中标6招标7天眼查 */
function mapZbContactSource(tiny) {
  const n = tiny == null ? -1 : Number(tiny);
  const table = {
    0: { label: "工商信息", code: "business" },
    1: { label: "B2B平台", code: "b2b" },
    2: { label: "其他", code: "other" },
    3: { label: "招投标", code: "bidding" },
    4: { label: "工商信息", code: "business" },
    5: { label: "招投标", code: "bidding" },
    6: { label: "招投标", code: "bidding" },
    7: { label: "工商信息", code: "business" },
  };
  return table[n] || { label: "其他", code: "other" };
}

function classifyContact(raw) {
  if (!raw) return "phone";
  const s = String(raw).trim();
  if (s.includes("@")) return "email";
  if (/省|市|区|县|路|街|镇|村|号|大厦|广场/.test(s)) return "address";
  return "phone";
}

function maskValue(type, raw) {
  const s = String(raw ?? "");
  if (type === "email" && s.includes("@")) {
    const [u, d] = s.split("@");
    if (u.length <= 2) return `**@${d}`;
    return `${u.slice(0, 2)}****@${d}`;
  }
  if (type === "phone") {
    const digits = s.replace(/\D/g, "");
    if (digits.length >= 7) {
      return `${digits.slice(0, 3)}****${digits.slice(-4)}`;
    }
    return s.length > 4 ? `${s.slice(0, 2)}****` : "****";
  }
  if (type === "address") {
    return s.length > 12 ? `${s.slice(0, 8)}…` : s;
  }
  return s;
}

/** company_contacts_info.info_sources：1招中标 2天眼查 */
function mapInfoSources(tiny) {
  const n = Number(tiny);
  if (n === 1) return { label: "招投标", code: "bidding" };
  if (n === 2) return { label: "工商信息", code: "business" };
  return { label: "其他", code: "other" };
}

async function upsertZbContacts(pool, ids) {
  if (ids.length === 0) return 0;
  const ph = placeholders(ids.length);
  const [rows] = await pool.query(
    `SELECT c.id AS zb_contact_id,
            c.company_id,
            c.phone,
            c.contact AS contact_name,
            c.source AS raw_source,
            se.id AS enterprise_id
     FROM zb_company_contact c
     INNER JOIN site_enterprise se ON se.zb_company_id = c.company_id
     WHERE c.company_id IN (${ph})
       AND (c.status IS NULL OR c.status = 0)`,
    ids
  );

  let n = 0;
  for (const row of rows) {
    const raw = row.phone || "";
    const type = classifyContact(raw);
    const { label, code } = mapZbContactSource(row.raw_source);
    const display = maskValue(type, raw);
    const sql = `
      INSERT INTO site_enterprise_contact (
        enterprise_id, contact_type, display_value, full_value,
        source_label, source_code, sort_order,
        zb_company_contact_id, company_contacts_info_id, raw_source_tinyint, updated_at
      ) VALUES (?,?,?,?,?,?,?,?,NULL,?,NOW())
      ON DUPLICATE KEY UPDATE
        display_value = VALUES(display_value),
        full_value = VALUES(full_value),
        source_label = VALUES(source_label),
        source_code = VALUES(source_code),
        raw_source_tinyint = VALUES(raw_source_tinyint),
        updated_at = VALUES(updated_at)
    `;
    await pool.query(sql, [
      row.enterprise_id,
      type,
      display,
      raw,
      label,
      code,
      0,
      row.zb_contact_id,
      row.raw_source,
    ]);
    n += 1;
  }
  return n;
}

async function upsertCompanyContactsInfo(pool, ids) {
  if (ids.length === 0) return 0;
  const ph = placeholders(ids.length);
  const [rows] = await pool.query(
    `SELECT cci.id AS cci_id,
            cci.contact_info,
            cci.info_sources,
            se.id AS enterprise_id
     FROM company_contacts_info cci
     INNER JOIN company_detail_info cdi ON cdi.id = cci.company_info_id
     INNER JOIN zb_company z ON z.company = cdi.company_name
     INNER JOIN site_enterprise se ON se.zb_company_id = z.id
     WHERE z.id IN (${ph})`,
    ids
  );

  let n = 0;
  for (const row of rows) {
    const raw = row.contact_info || "";
    const type = classifyContact(raw);
    const { label, code } = mapInfoSources(row.info_sources);
    const display = maskValue(type, raw);
    const sql = `
      INSERT INTO site_enterprise_contact (
        enterprise_id, contact_type, display_value, full_value,
        source_label, source_code, sort_order,
        zb_company_contact_id, company_contacts_info_id, raw_source_tinyint, updated_at
      ) VALUES (?,?,?,?,?,?,0,NULL,?,?,NOW())
      ON DUPLICATE KEY UPDATE
        display_value = VALUES(display_value),
        full_value = VALUES(full_value),
        source_label = VALUES(source_label),
        source_code = VALUES(source_code),
        raw_source_tinyint = VALUES(raw_source_tinyint),
        updated_at = VALUES(updated_at)
    `;
    await pool.query(sql, [
      row.enterprise_id,
      type,
      display,
      raw,
      label,
      code,
      row.cci_id,
      row.info_sources,
    ]);
    n += 1;
  }
  return n;
}

async function refreshContactCounts(pool, ids) {
  if (ids.length === 0) return;
  const ph = placeholders(ids.length);
  await pool.query(
    `UPDATE site_enterprise se
     SET contact_count = (
       SELECT COUNT(*) FROM site_enterprise_contact c WHERE c.enterprise_id = se.id
     )
     WHERE se.zb_company_id IN (${ph})`,
    ids
  );
}

async function main() {
  const batch = parseArg("--batch", 2000);
  const maxLoops = parseArg("--max-loops", 50);
  const full = hasFlag("--full");
  const dry = hasFlag("--dry-run");

  const pool = await getPool();
  let loops = 0;
  let totalCompanies = 0;
  let totalZbContacts = 0;
  let totalCci = 0;
  let fullCursor = 0;

  try {
    while (loops < maxLoops) {
      loops += 1;
      const ids = full
        ? await fetchFullScanCompanyIds(pool, batch, fullCursor)
        : await fetchIncrementalCompanyIds(pool, batch);
      if (ids.length === 0) {
        console.log(`[${loops}] 无待同步企业，结束。`);
        break;
      }
      if (full) {
        fullCursor = Math.max(...ids);
      }
      console.log(
        `[${loops}] 本批企业 ${ids.length} 家（batch=${batch}, full=${full}）`
      );
      if (dry) {
        console.log("dry-run：跳过写入（本批将处理的企业数见上）。");
        break;
      }

      await upsertEnterprises(pool, ids);
      totalCompanies += ids.length;

      const zbN = await upsertZbContacts(pool, ids);
      totalZbContacts += zbN;

      const cciN = await upsertCompanyContactsInfo(pool, ids);
      totalCci += cciN;

      await refreshContactCounts(pool, ids);

      console.log(
        `    写入/更新主档 ${ids.length}；zb_company_contact 行 ${zbN}；company_contacts_info 行 ${cciN}`
      );
    }

    if (dry) {
      console.log("完成：dry-run 未写入任何数据。");
    } else {
      console.log(
        `完成：累计处理企业约 ${totalCompanies}；zb 联系人 ${totalZbContacts}；CCI 联系人 ${totalCci}`
      );
    }
  } finally {
    await closePool();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
