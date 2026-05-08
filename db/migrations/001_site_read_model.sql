-- =============================================================================
-- 企数通：网站读模型（只新增表，不改原表）
-- 库名：请在执行前 USE 到你的业务库（如 penglin）
-- 说明：ETL/同步程序负责从 zb_company、zb_company_contact、company_contacts_info
--       等原表灌入 site_*；前台只读 site_* 与 dim_*
-- =============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- -----------------------------------------------------------------------------
-- 1) 前台行业维表（与 lib/data.ts 中 12 个 slug 对齐）
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `map_category_type_to_site_category`;
DROP TABLE IF EXISTS `map_company_nature_to_site_category`;
DROP TABLE IF EXISTS `site_update_feed`;
DROP TABLE IF EXISTS `site_enterprise_stats`;
DROP TABLE IF EXISTS `site_enterprise_contact`;
DROP TABLE IF EXISTS `site_enterprise`;
DROP TABLE IF EXISTS `dim_site_category`;
DROP TABLE IF EXISTS `dim_region`;

CREATE TABLE `dim_site_category` (
  `id` TINYINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '前台行业ID',
  `slug` VARCHAR(32) NOT NULL COMMENT 'URL 用英文标识，如 school、hospital',
  `name_zh` VARCHAR(32) NOT NULL COMMENT '中文展示名',
  `description` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '列表/SEO 用短描述',
  `sort_order` SMALLINT NOT NULL DEFAULT 0 COMMENT '首页展示顺序，越小越靠前',
  `is_active` TINYINT UNSIGNED NOT NULL DEFAULT 1 COMMENT '1启用 0停用',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='网站行业维表（12大类）';

-- 与 components/category-grid、lib/data.ts 中 slug 一致
INSERT INTO `dim_site_category` (`slug`, `name_zh`, `description`, `sort_order`) VALUES
('school', '学校机构', '幼儿园、中小学、高校、培训机构', 10),
('hospital', '医疗机构', '医院、诊所、卫生院、体检中心', 20),
('elevator', '电梯企业', '电梯制造、安装、维保企业', 30),
('medical-equipment', '医疗设备', '医疗器械生产商、经销商、代理商', 40),
('manufacturing', '制造企业', '机械、电子、化工等制造业企业', 50),
('construction', '建筑地产', '房地产、建筑施工、装饰装修', 60),
('logistics', '物流运输', '快递物流、货运、仓储企业', 70),
('repair', '维修服务', '设备维修、汽修、家电维修', 80),
('retail', '批发零售', '商贸批发、零售连锁、电商企业', 90),
('technology', '科技信息', '软件开发、IT服务、互联网企业', 100),
('agriculture', '农林牧渔', '农业种植、畜牧养殖、渔业企业', 110),
('catering', '餐饮服务', '餐饮连锁、酒店宾馆、旅游服务', 120);

-- -----------------------------------------------------------------------------
-- 2) 原 category_type.id -> 前台行业（可选，用于若你们用字典表归类）
-- -----------------------------------------------------------------------------
CREATE TABLE `map_category_type_to_site_category` (
  `category_type_id` INT NOT NULL COMMENT 'category_type.id',
  `site_category_id` TINYINT UNSIGNED NOT NULL COMMENT 'dim_site_category.id',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`category_type_id`),
  KEY `idx_site_category` (`site_category_id`),
  CONSTRAINT `fk_map_ct_site_cat` FOREIGN KEY (`site_category_id`) REFERENCES `dim_site_category` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='原行业字典到前台12类的映射';

-- -----------------------------------------------------------------------------
-- 3) zb_company.first_nature / second_nature -> 前台行业（由业务填规则）
-- -----------------------------------------------------------------------------
CREATE TABLE `map_company_nature_to_site_category` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `first_nature` INT NULL COMMENT 'zb_company.first_nature，NULL 表示通配',
  `second_nature` INT NULL COMMENT 'zb_company.second_nature，NULL 表示通配',
  `site_category_id` TINYINT UNSIGNED NOT NULL,
  `priority` SMALLINT NOT NULL DEFAULT 0 COMMENT '多条命中时取 priority 最大',
  `remark` VARCHAR(128) NOT NULL DEFAULT '',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_nature_pair` (`first_nature`, `second_nature`),
  KEY `idx_site_category` (`site_category_id`),
  CONSTRAINT `fk_map_nature_site_cat` FOREIGN KEY (`site_category_id`) REFERENCES `dim_site_category` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='公司性质字段到前台12类的映射（需业务配置）';

-- -----------------------------------------------------------------------------
-- 4) 地区维表（建议首次从 phpcms_area_new_20200821 灌入；也可仅作扩展字段）
-- -----------------------------------------------------------------------------
CREATE TABLE `dim_region` (
  `areaid` SMALLINT UNSIGNED NOT NULL COMMENT '与 phpcms_area_new_20200821.areaid 对齐',
  `parent_areaid` SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  `name` VARCHAR(64) NOT NULL,
  `level` TINYINT UNSIGNED NOT NULL DEFAULT 1 COMMENT '1省/直辖市 2市 3区县',
  `slug` VARCHAR(64) NULL COMMENT '可选：用于 /region/xxx 的英文或拼音 slug',
  `is_active` TINYINT UNSIGNED NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`areaid`),
  KEY `idx_parent` (`parent_areaid`),
  KEY `idx_level_name` (`level`, `name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='网站用地区维表（从旧行政区表同步）';

-- 首次全量灌入地区维（与 phpcms 表 areaid 对齐，供外键使用）
-- level：parentid=0 为省级；其余先标为 2，后续可按三级行政区再跑脚本修正
INSERT INTO `dim_region` (`areaid`, `parent_areaid`, `name`, `level`, `is_active`)
SELECT
  `areaid`,
  `parentid`,
  `name`,
  CASE WHEN `parentid` = 0 THEN 1 ELSE 2 END AS `level`,
  CASE WHEN IFNULL(`deleted`, 0) = 1 THEN 0 ELSE 1 END AS `is_active`
FROM `phpcms_area_new_20200821`;

-- -----------------------------------------------------------------------------
-- 5) 企业主档（网站主键；与 zb_company 一对一）
-- -----------------------------------------------------------------------------
CREATE TABLE `site_enterprise` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '网站 enterprise id',
  `zb_company_id` INT UNSIGNED NOT NULL COMMENT 'zb_company.id',
  `legal_name` VARCHAR(255) NOT NULL COMMENT '企业名称，可与 zb_company.company 一致',
  `site_category_id` TINYINT UNSIGNED NULL COMMENT '前台行业',
  `province_areaid` SMALLINT UNSIGNED NULL COMMENT '省/直辖市 areaid',
  `city_areaid` SMALLINT UNSIGNED NULL COMMENT '市/区 areaid（按你们口径存市或区）',
  `established_year` SMALLINT NULL,
  `registered_capital` VARCHAR(64) NULL,
  `legal_person` VARCHAR(64) NULL,
  `business_scope` TEXT NULL,
  `introduction` TEXT NULL,
  `registered_address` VARCHAR(512) NULL,
  `contact_count` INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '冗余：联系方式条数',
  `first_seen_at` DATETIME NULL COMMENT '首次进入网站库时间',
  `last_synced_at` DATETIME NULL COMMENT '上次从原库同步时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '列表排序用',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_zb_company` (`zb_company_id`),
  KEY `idx_cat_prov_city_updated` (`site_category_id`, `province_areaid`, `city_areaid`, `updated_at`),
  KEY `idx_updated` (`updated_at`),
  KEY `idx_name` (`legal_name`(100)),
  CONSTRAINT `fk_site_ent_zb` FOREIGN KEY (`zb_company_id`) REFERENCES `zb_company` (`id`),
  CONSTRAINT `fk_site_ent_cat` FOREIGN KEY (`site_category_id`) REFERENCES `dim_site_category` (`id`),
  CONSTRAINT `fk_site_ent_prov` FOREIGN KEY (`province_areaid`) REFERENCES `dim_region` (`areaid`),
  CONSTRAINT `fk_site_ent_city` FOREIGN KEY (`city_areaid`) REFERENCES `dim_region` (`areaid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='网站企业主档';

-- -----------------------------------------------------------------------------
-- 6) 联系方式（一行一条；合并 zb_company_contact / company_contacts_info 后写入）
-- -----------------------------------------------------------------------------
CREATE TABLE `site_enterprise_contact` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `enterprise_id` BIGINT UNSIGNED NOT NULL,
  `contact_type` ENUM('phone','email','address') NOT NULL,
  `display_value` VARCHAR(255) NOT NULL COMMENT '列表/未登录展示（可脱敏）',
  `full_value` VARCHAR(512) NULL COMMENT '登录后完整值；敏感字段建议应用层加密',
  `source_label` VARCHAR(32) NOT NULL DEFAULT '' COMMENT '如：工商信息、招投标，与前端 sourceColors 对齐',
  `source_code` VARCHAR(32) NOT NULL DEFAULT '' COMMENT '如：business、bidding，便于筛选',
  `sort_order` INT NOT NULL DEFAULT 0,
  `zb_company_contact_id` INT UNSIGNED NULL COMMENT '来源 zb_company_contact.id',
  `company_contacts_info_id` INT UNSIGNED NULL COMMENT '来源 company_contacts_info.id',
  `raw_source_tinyint` TINYINT NULL COMMENT '保留原 source/info_sources 便于追溯',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_zb_contact` (`zb_company_contact_id`),
  UNIQUE KEY `uk_company_contacts_row` (`company_contacts_info_id`),
  KEY `idx_ent_type` (`enterprise_id`, `contact_type`),
  KEY `idx_ent_sort` (`enterprise_id`, `sort_order`),
  KEY `idx_display_prefix` (`display_value`(32)),
  CONSTRAINT `fk_sec_ent` FOREIGN KEY (`enterprise_id`) REFERENCES `site_enterprise` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='网站企业联系方式';

-- -----------------------------------------------------------------------------
-- 7) 聚合统计（首页/分类页/地区页用；定时任务刷新）
-- -----------------------------------------------------------------------------
CREATE TABLE `site_enterprise_stats` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `stat_date` DATE NOT NULL COMMENT '统计日期（按天快照）',
  `dimension` ENUM('global','category','province','city','category_province','category_city') NOT NULL,
  `site_category_id` TINYINT UNSIGNED NULL,
  `province_areaid` SMALLINT UNSIGNED NULL,
  `city_areaid` SMALLINT UNSIGNED NULL,
  `entity_count` BIGINT UNSIGNED NOT NULL DEFAULT 0,
  `contact_count` BIGINT UNSIGNED NOT NULL DEFAULT 0,
  `computed_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_dim` (`stat_date`,`dimension`,`site_category_id`,`province_areaid`,`city_areaid`),
  KEY `idx_stat_date_dim` (`stat_date`,`dimension`),
  CONSTRAINT `fk_stats_cat` FOREIGN KEY (`site_category_id`) REFERENCES `dim_site_category` (`id`),
  CONSTRAINT `fk_stats_prov` FOREIGN KEY (`province_areaid`) REFERENCES `dim_region` (`areaid`),
  CONSTRAINT `fk_stats_city` FOREIGN KEY (`city_areaid`) REFERENCES `dim_region` (`areaid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='网站聚合统计快照';

-- -----------------------------------------------------------------------------
-- 8) 首页「数据动态」流水（ETL 每次批量后 append）
-- -----------------------------------------------------------------------------
CREATE TABLE `site_update_feed` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `feed_type` ENUM('new','update') NOT NULL DEFAULT 'update',
  `site_category_id` TINYINT UNSIGNED NULL,
  `province_areaid` SMALLINT UNSIGNED NULL,
  `delta_entities` INT NOT NULL DEFAULT 0,
  `delta_contacts` INT NOT NULL DEFAULT 0,
  `summary` VARCHAR(255) NOT NULL DEFAULT '',
  `occurred_at` DATETIME NOT NULL COMMENT '业务上的发生时间',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_occurred` (`occurred_at`),
  KEY `idx_cat_prov` (`site_category_id`, `province_areaid`),
  CONSTRAINT `fk_feed_cat` FOREIGN KEY (`site_category_id`) REFERENCES `dim_site_category` (`id`),
  CONSTRAINT `fk_feed_prov` FOREIGN KEY (`province_areaid`) REFERENCES `dim_region` (`areaid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='首页最近更新/动态';

SET FOREIGN_KEY_CHECKS = 1;

-- =============================================================================
-- 执行顺序提示：
-- 1. 先灌 dim_region（可用上面注释的 INSERT…SELECT，或你们自己的清洗规则）
-- 2. 配置 map_company_nature_to_site_category / map_category_type_to_site_category
-- 3. 同步写入 site_enterprise、site_enterprise_contact
-- 4. 定时任务刷新 site_enterprise_stats、site_update_feed
-- =============================================================================
