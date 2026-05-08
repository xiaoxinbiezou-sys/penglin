-- =============================================================================
-- 示例：zb_company.first_nature / second_nature -> dim_site_category.id
-- 执行前请用业务 SQL 核对 nature 含义；以下为样例，可按需删改。
-- dim_site_category.id 与 001 迁移插入顺序一致：1学校…12餐饮（见 dim_site_category 表）
-- =============================================================================

SET NAMES utf8mb4;

-- 示例：样例数据中出现的组合（来自探查样例，需业务确认后保留或调整）
INSERT IGNORE INTO `map_company_nature_to_site_category`
  (`first_nature`, `second_nature`, `site_category_id`, `priority`, `remark`)
VALUES
  (5, 249, 1, 10, '示例：中学类 -> 学校机构，需业务确认'),
  (2, 192, 7, 10, '示例：物流相关 -> 物流运输，需业务确认'),
  (2, 179, 7, 10, '示例：物流/边检站类 -> 物流运输，需业务确认');

-- 可选：通配兜底（整库未命中映射时归入「制造企业」等），同一时间只允许一条通配
-- INSERT IGNORE INTO map_company_nature_to_site_category
--   (first_nature, second_nature, site_category_id, priority, remark)
-- VALUES
--   (NULL, NULL, 5, -100, '兜底：未配置 nature 的企业归入制造企业（慎用）');
