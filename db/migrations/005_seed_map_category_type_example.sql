-- =============================================================================
-- 可选：category_type.id -> dim_site_category.id
-- 需先统计你们库里 category_type 与业务的对应关系后再批量 INSERT。
-- =============================================================================

SET NAMES utf8mb4;

-- 示例（占位）：把字典 id=10 映射到「科技信息」
-- INSERT IGNORE INTO map_category_type_to_site_category (category_type_id, site_category_id)
-- VALUES (10, 10);
