
# 开发(Dev) - rm-2zez9xe1x0256m89w9o.mysql.rds.aliyuncs.com:3306

[OK] 连接成功

## 数据库列表 (1 个)
- penglin

## 数据库: `penglin`
**表数量: 11**


### 表: `category_type`
- 引擎: InnoDB | 注释: 行业类型字典表 | 估计行数: 159

#### 字段 (3)
| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |
|------|------|----|----|------|-------|------|
| id | int | PRI | NO |  | auto_increment | 主键 |
| name | varchar(20) |  | NO |  |  | 行业类型名称 |
| pid | int | MUL | NO |  |  | 父级id |

#### 索引
- `idx_pid` (pid) BTREE
- `PRIMARY` (id) UNIQUE BTREE

- **精确行数: 159**

#### 样例数据 (前 2 行)
```json
{"id":1,"name":"商业公司","pid":0}
```
```json
{"id":2,"name":"政府机构","pid":0}
```

### 表: `company_contacts_info`
- 引擎: InnoDB | 注释: 企业联系人信息 | 估计行数: 40958470

#### 字段 (10)
| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |
|------|------|----|----|------|-------|------|
| id | int unsigned | PRI | NO |  | auto_increment |  |
| contacts | varchar(50) |  | NO |  |  | 联系人 |
| contact_info | varchar(50) |  | NO |  |  | 联系方式 |
| company_info_id | int | MUL | NO |  |  | 所属公司信息id |
| info_sources | tinyint |  | NO |  |  | 1 招中标信息   2天眼查(法人) |
| phone_type | tinyint(1) |  | NO | 1 |  | 联系电话标识  1手机，2座机，3手机重复，4座机重复，5不规范 |
| content_id | int |  | NO |  |  | 最新来源公告id |
| source_update | datetime |  | NO | CURRENT_TIMESTAMP | DEFAULT_GENERATED | 来源最新更新时间 |
| gmt_create | datetime |  | NO | CURRENT_TIMESTAMP | DEFAULT_GENERATED | 录入时间 |
| gmt_update | datetime |  | NO | CURRENT_TIMESTAMP | DEFAULT_GENERATED | 更新时间 |

#### 索引
- `PRIMARY` (id) UNIQUE BTREE
- `uix_contacts_info_company_id` (company_info_id, contact_info, contacts) UNIQUE BTREE

- 精确行数: 查询超时/失败

#### 样例数据 (前 2 行)
```json
{"id":1,"contacts":"杜晨阳","contact_info":"13594135590","company_info_id":2,"info_sources":2,"phone_type":1,"content_id":0,"source_update":"2023-03-06T16:00:00.000Z","gmt_create":"2023-03-06T16:00:00.000Z","gmt_update":"2023-03-06T16:00:00.000Z"}
```
```json
{"id":2,"contacts":"何后兴","contact_info":"18785888857","company_info_id":6,"info_sources":2,"phone_type":1,"content_id":0,"source_update":"2023-03-06T16:00:00.000Z","gmt_create":"2023-03-06T16:00:00.000Z","gmt_update":"2023-03-06T16:00:00.000Z"}
```

### 表: `company_detail_info`
- 引擎: InnoDB | 注释: (无) | 估计行数: 23625046

#### 字段 (4)
| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |
|------|------|----|----|------|-------|------|
| id | int unsigned | PRI | NO |  | auto_increment |  |
| company_name | varchar(100) | UNI | YES |  |  |  |
| gmt_create | datetime |  | YES |  |  |  |
| gmt_update | datetime |  | YES |  |  |  |

#### 索引
- `PRIMARY` (id) UNIQUE BTREE
- `uk` (company_name) UNIQUE BTREE

- **精确行数: 25611840**

#### 样例数据 (前 2 行)
```json
{"id":1,"company_name":"丁其龙","gmt_create":"2023-03-12T16:00:00.000Z","gmt_update":"2023-03-12T16:00:00.000Z"}
```
```json
{"id":2,"company_name":"重庆市巨和园林设计工程有限公司","gmt_create":"2023-03-12T16:00:00.000Z","gmt_update":"2023-03-12T16:00:00.000Z"}
```

### 表: `contact_source_info`
- 引擎: InnoDB | 注释: 联系人来源表 | 估计行数: 315787802

#### 字段 (6)
| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |
|------|------|----|----|------|-------|------|
| id | int | PRI | NO |  | auto_increment | 唯一主键 |
| content_id | int | MUL | NO |  |  | 公告id |
| contact_id | int | MUL | NO |  |  | 联系人id |
| content_type | tinyint |  | NO |  |  | 公告类型 1:招标  2：中标 |
| publish_time | int |  | NO |  |  | 发布时间  秒戳 |
| gmt_create | datetime |  | NO | CURRENT_TIMESTAMP | DEFAULT_GENERATED | 创建时间 |

#### 索引
- `idx_contactId_type_publish_time` (contact_id, content_type, publish_time) BTREE
- `idx_contentId_contactId` (content_id, contact_id) UNIQUE BTREE
- `PRIMARY` (id) UNIQUE BTREE

- 精确行数: 查询超时/失败

#### 样例数据 (前 2 行)
```json
{"id":1,"content_id":337633255,"contact_id":322543097,"content_type":2,"publish_time":1679047269,"gmt_create":"2023-03-17T10:32:48.000Z"}
```
```json
{"id":2,"content_id":337633255,"contact_id":322543102,"content_type":2,"publish_time":1679047269,"gmt_create":"2023-03-17T10:32:48.000Z"}
```

### 表: `phpcms_area_new_20200821`
- 引擎: InnoDB | 注释: (无) | 估计行数: 3536

#### 字段 (12)
| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |
|------|------|----|----|------|-------|------|
| areaid | smallint unsigned | PRI | NO |  | auto_increment |  |
| name | varchar(30) |  | NO |  |  |  |
| style | varchar(35) |  | NO |  |  |  |
| parentid | smallint unsigned | MUL | NO | 0 |  |  |
| arrparentid | varchar(255) |  | NO |  |  |  |
| child | tinyint unsigned |  | NO | 0 |  |  |
| arrchildid | mediumtext |  | NO |  |  |  |
| template | varchar(50) |  | NO |  |  |  |
| listorder | smallint unsigned |  | NO | 0 |  |  |
| hits | int unsigned |  | NO | 0 |  |  |
| status | int |  | YES |  |  | 变更类型：1新增，2改名，3层级变动 |
| deleted | int |  | YES |  |  | 是否业务删除：1业务删除 |

#### 索引
- `parentid` (parentid, listorder) BTREE
- `PRIMARY` (areaid) UNIQUE BTREE

- **精确行数: 3536**

#### 样例数据 (前 2 行)
```json
{"areaid":1,"name":"安徽","style":"","parentid":0,"arrparentid":"0","child":1,"arrchildid":"1,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64...","template":"area","listorder":1,"hits":0,"status":null,"deleted":null}
```
```json
{"areaid":2,"name":"北京","style":"","parentid":0,"arrparentid":"0","child":1,"arrchildid":"2,126,127,128,129,2702,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321","template":"area","listorder":2,"hits":0,"status":null,"deleted":null}
```

### 表: `zb_company`
- 引擎: InnoDB | 注释: 公司数据 | 估计行数: 13284607

#### 字段 (6)
| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |
|------|------|----|----|------|-------|------|
| id | int unsigned | PRI | NO |  | auto_increment |  |
| company | varchar(255) | UNI | YES |  |  |  |
| first_nature | int |  | YES |  |  |  |
| second_nature | int |  | YES |  |  |  |
| gmt_create | datetime |  | YES |  |  |  |
| gmt_update | datetime |  | YES |  |  |  |

#### 索引
- `PRIMARY` (id) UNIQUE BTREE
- `uk_company_name` (company) UNIQUE BTREE

- **精确行数: 13256518**

#### 样例数据 (前 2 行)
```json
{"id":1,"company":"新源县塔勒德镇中学","first_nature":5,"second_nature":249,"gmt_create":"2025-11-03T07:51:56.000Z","gmt_update":"2026-03-18T19:26:59.000Z"}
```
```json
{"id":2,"company":"京东物流深圳大件惠州小米直揽至广州分拣中心","first_nature":2,"second_nature":192,"gmt_create":"2025-11-03T07:51:57.000Z","gmt_update":"2025-11-03T23:40:00.000Z"}
```

### 表: `zb_company_contact`
- 引擎: InnoDB | 注释: 联系方式 | 估计行数: 16530452

#### 字段 (9)
| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |
|------|------|----|----|------|-------|------|
| id | int unsigned | PRI | NO |  | auto_increment |  |
| company_id | int | MUL | YES |  |  | zb_company_type.id |
| phone | varchar(20) |  | YES |  |  |  |
| contact | varchar(20) |  | YES |  |  |  |
| source | tinyint |  | YES |  |  | 0官网1乙方宝2其他3项目4原有5中标6招标7天眼查 |
| status | tinyint |  | YES |  |  | 0.正常 1.空号 2.黑名单 |
| project_count | int |  | YES |  |  |  |
| gmt_create | datetime |  | YES |  |  |  |
| gmt_update | datetime |  | YES |  |  |  |

#### 索引
- `idx_company_id_phone` (company_id, phone) UNIQUE BTREE
- `PRIMARY` (id) UNIQUE BTREE

- **精确行数: 16974080**

#### 样例数据 (前 2 行)
```json
{"id":1,"company_id":23,"phone":"15599667136","contact":"马俊杰","source":0,"status":0,"project_count":1,"gmt_create":"2025-11-03T07:52:00.000Z","gmt_update":"2025-11-03T07:52:00.000Z"}
```
```json
{"id":2,"company_id":42,"phone":"19915285829","contact":"魏红","source":0,"status":0,"project_count":1,"gmt_create":"2025-11-03T07:52:00.000Z","gmt_update":"2025-11-03T07:52:00.000Z"}
```

### 表: `zb_company_expand`
- 引擎: InnoDB | 注释: 公司(	天眼查)扩展数据 | 估计行数: 0

#### 字段 (4)
| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |
|------|------|----|----|------|-------|------|
| id | int unsigned | PRI | NO |  | auto_increment |  |
| company_id | int |  | YES |  |  | zb_company.id |
| gmt_create | datetime |  | YES |  |  |  |
| gmt_update | datetime |  | YES |  |  |  |

#### 索引
- `PRIMARY` (id) UNIQUE BTREE

- **精确行数: 0**

### 表: `zb_company_type`
- 引擎: InnoDB | 注释: 公司招中标类型 | 估计行数: 13972878

#### 字段 (4)
| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |
|------|------|----|----|------|-------|------|
| id | int unsigned | PRI | NO |  | auto_increment |  |
| company_id | int | MUL | YES |  |  | zb_company.id |
| company_type | tinyint |  | YES |  |  | 0 天眼查 1 招标2 中标 3 代理 4招中表 5 招中标+天眼查 |
| gmt_create | datetime |  | YES |  |  |  |

#### 索引
- `idx_company_id_type` (company_id, company_type) UNIQUE BTREE
- `PRIMARY` (id) UNIQUE BTREE

- **精确行数: 14353415**

#### 样例数据 (前 2 行)
```json
{"id":1,"company_id":1,"company_type":1,"gmt_create":"2025-11-03T07:51:57.000Z"}
```
```json
{"id":2,"company_id":2,"company_type":1,"gmt_create":"2025-11-03T07:51:57.000Z"}
```

### 表: `zb_data_expand`
- 引擎: InnoDB | 注释: 招中标大字段 | 估计行数: 243997813

#### 字段 (7)
| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |
|------|------|----|----|------|-------|------|
| content_id | bigint | PRI | NO |  |  |  |
| title | varchar(100) |  | YES |  |  |  |
| bidding_amount | decimal(25,1) |  | YES |  |  |  |
| budget_amount | decimal(25,1) |  | YES |  |  |  |
| url | varchar(100) |  | YES |  |  |  |
| gmt_create | datetime |  | YES |  |  |  |
| gmt_update | datetime |  | YES |  |  |  |

#### 索引
- `PRIMARY` (content_id) UNIQUE BTREE

- 精确行数: 查询超时/失败

#### 样例数据 (前 2 行)
```json
{"content_id":3982919,"title":"国际酒饮交易中心(一期)项目","bidding_amount":null,"budget_amount":null,"url":null,"gmt_create":"2025-12-23T14:33:29.000Z","gmt_update":"2025-12-23T14:33:29.000Z"}
```
```json
{"content_id":38513393,"title":"总建筑面积39600平方米小学建设项目","bidding_amount":null,"budget_amount":null,"url":null,"gmt_create":"2025-12-10T16:45:32.000Z","gmt_update":"2025-12-10T16:45:32.000Z"}
```

### 表: `zb_data_info`
- 引擎: InnoDB | 注释: 招中标基础字段 | 估计行数: 130312012

#### 字段 (13)
| 字段 | 类型 | 键 | NULL | 默认 | EXTRA | 注释 |
|------|------|----|----|------|-------|------|
| content_id | bigint | PRI | NO |  |  |  |
| tender_contact_id | int |  | YES |  |  | zb_company_contact.id |
| bidder_contact_id | int |  | YES |  |  |  |
| agent_contact_id | int |  | YES |  |  |  |
| publish_date | int |  | YES |  |  |  |
| publish_year | smallint |  | YES |  |  |  |
| province | smallint |  | YES |  |  |  |
| city | smallint |  | YES |  |  |  |
| prog_id | tinyint |  | YES |  |  |  |
| cat_id | smallint |  | YES |  |  |  |
| notice_segment_type | tinyint |  | YES |  |  |  |
| gmt_create | datetime |  | YES |  |  |  |
| gmt_update | datetime |  | YES |  |  |  |

#### 索引
- `PRIMARY` (content_id) UNIQUE BTREE

- 精确行数: 查询超时/失败

#### 样例数据 (前 2 行)
```json
{"content_id":109159521,"tender_contact_id":9482641,"bidder_contact_id":null,"agent_contact_id":null,"publish_date":1586876192,"publish_year":2020,"province":3,"city":135,"prog_id":3,"cat_id":54,"notice_segment_type":12,"gmt_create":"2025-12-25T08:39:28.000Z","gmt_update":"2025-12-25T08:39:28.000Z"}
```
```json
{"content_id":139394985,"tender_contact_id":16168117,"bidder_contact_id":null,"agent_contact_id":null,"publish_date":1583320672,"publish_year":2020,"province":25,"city":2089,"prog_id":0,"cat_id":43,"notice_segment_type":3,"gmt_create":"2025-12-26T13:52:48.000Z","gmt_update":"2025-12-26T13:52:48.000Z"}
```

[关闭] 开发(Dev) 连接已关闭


=== 全部探查完成 ===