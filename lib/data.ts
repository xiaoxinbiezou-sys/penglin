import {
  GraduationCap,
  Stethoscope,
  ArrowUpDown,
  Pill,
  Factory,
  Building,
  Truck,
  Wrench,
  ShoppingBag,
  Cpu,
  Leaf,
  Utensils,
  LucideIcon,
} from "lucide-react";

export interface Category {
  name: string;
  slug: string;
  entityCount: string;
  contactCount: string;
  icon: LucideIcon;
  description: string;
  color: string;
}

export const categories: Category[] = [
  {
    name: "学校机构",
    slug: "school",
    entityCount: "156,800+",
    contactCount: "482,000+",
    icon: GraduationCap,
    description: "幼儿园、中小学、高校、培训机构",
    color: "text-blue-400",
  },
  {
    name: "医疗机构",
    slug: "hospital",
    entityCount: "89,500+",
    contactCount: "356,000+",
    icon: Stethoscope,
    description: "医院、诊所、卫生院、体检中心",
    color: "text-red-400",
  },
  {
    name: "电梯企业",
    slug: "elevator",
    entityCount: "45,200+",
    contactCount: "128,000+",
    icon: ArrowUpDown,
    description: "电梯制造、安装、维保企业",
    color: "text-cyan-400",
  },
  {
    name: "医疗设备",
    slug: "medical-equipment",
    entityCount: "78,600+",
    contactCount: "245,000+",
    icon: Pill,
    description: "医疗器械生产商、经销商、代理商",
    color: "text-green-400",
  },
  {
    name: "制造企业",
    slug: "manufacturing",
    entityCount: "320,000+",
    contactCount: "1,280,000+",
    icon: Factory,
    description: "机械、电子、化工等制造业企业",
    color: "text-orange-400",
  },
  {
    name: "建筑地产",
    slug: "construction",
    entityCount: "185,000+",
    contactCount: "720,000+",
    icon: Building,
    description: "房地产、建筑施工、装饰装修",
    color: "text-yellow-400",
  },
  {
    name: "物流运输",
    slug: "logistics",
    entityCount: "126,800+",
    contactCount: "380,000+",
    icon: Truck,
    description: "快递物流、货运、仓储企业",
    color: "text-purple-400",
  },
  {
    name: "维修服务",
    slug: "repair",
    entityCount: "98,500+",
    contactCount: "295,000+",
    icon: Wrench,
    description: "设备维修、汽修、家电维修",
    color: "text-pink-400",
  },
  {
    name: "批发零售",
    slug: "retail",
    entityCount: "456,000+",
    contactCount: "1,820,000+",
    icon: ShoppingBag,
    description: "商贸批发、零售连锁、电商企业",
    color: "text-rose-400",
  },
  {
    name: "科技信息",
    slug: "technology",
    entityCount: "234,500+",
    contactCount: "890,000+",
    icon: Cpu,
    description: "软件开发、IT服务、互联网企业",
    color: "text-indigo-400",
  },
  {
    name: "农林牧渔",
    slug: "agriculture",
    entityCount: "167,800+",
    contactCount: "420,000+",
    icon: Leaf,
    description: "农业种植、畜牧养殖、渔业企业",
    color: "text-lime-400",
  },
  {
    name: "餐饮服务",
    slug: "catering",
    entityCount: "289,600+",
    contactCount: "1,150,000+",
    icon: Utensils,
    description: "餐饮连锁、酒店宾馆、旅游服务",
    color: "text-amber-400",
  },
];

export interface City {
  name: string;
  count: string;
}

export interface Province {
  name: string;
  count: string;
  cities: City[];
}

export interface Region {
  name: string;
  provinces: Province[];
}

export const regions: Region[] = [
  {
    name: "华北",
    provinces: [
      {
        name: "北京",
        count: "186,500",
        cities: [
          { name: "东城区", count: "12,500" },
          { name: "西城区", count: "11,800" },
          { name: "朝阳区", count: "35,600" },
          { name: "海淀区", count: "28,900" },
          { name: "丰台区", count: "18,500" },
          { name: "通州区", count: "15,200" },
          { name: "大兴区", count: "14,800" },
          { name: "顺义区", count: "12,600" },
        ],
      },
      {
        name: "天津",
        count: "78,200",
        cities: [
          { name: "和平区", count: "5,600" },
          { name: "河东区", count: "6,800" },
          { name: "河西区", count: "7,200" },
          { name: "南开区", count: "8,500" },
          { name: "河北区", count: "5,200" },
          { name: "滨海新区", count: "18,600" },
        ],
      },
      {
        name: "河北",
        count: "156,800",
        cities: [
          { name: "石家庄", count: "28,500" },
          { name: "唐山", count: "22,600" },
          { name: "保定", count: "18,900" },
          { name: "邯郸", count: "16,500" },
          { name: "廊坊", count: "14,200" },
          { name: "沧州", count: "12,800" },
        ],
      },
      {
        name: "山西",
        count: "89,600",
        cities: [
          { name: "太原", count: "25,600" },
          { name: "大同", count: "12,500" },
          { name: "运城", count: "10,800" },
          { name: "临汾", count: "9,600" },
          { name: "晋中", count: "8,500" },
        ],
      },
      {
        name: "内蒙古",
        count: "67,800",
        cities: [
          { name: "呼和浩特", count: "18,500" },
          { name: "包头", count: "14,200" },
          { name: "鄂尔多斯", count: "12,600" },
          { name: "赤峰", count: "8,900" },
        ],
      },
    ],
  },
  {
    name: "华东",
    provinces: [
      {
        name: "上海",
        count: "234,600",
        cities: [
          { name: "浦东新区", count: "52,600" },
          { name: "黄浦区", count: "18,500" },
          { name: "徐汇区", count: "22,800" },
          { name: "静安区", count: "19,600" },
          { name: "长宁区", count: "15,200" },
          { name: "闵行区", count: "28,500" },
        ],
      },
      {
        name: "江苏",
        count: "289,500",
        cities: [
          { name: "南京", count: "45,600" },
          { name: "苏州", count: "52,800" },
          { name: "无锡", count: "38,500" },
          { name: "常州", count: "28,600" },
          { name: "南通", count: "25,200" },
          { name: "徐州", count: "22,500" },
        ],
      },
      {
        name: "浙江",
        count: "267,800",
        cities: [
          { name: "杭州", count: "58,600" },
          { name: "宁波", count: "42,500" },
          { name: "温州", count: "35,800" },
          { name: "嘉兴", count: "22,600" },
          { name: "绍兴", count: "18,900" },
          { name: "金华", count: "16,500" },
        ],
      },
      {
        name: "安徽",
        count: "145,600",
        cities: [
          { name: "合肥", count: "38,500" },
          { name: "芜湖", count: "18,600" },
          { name: "蚌埠", count: "12,500" },
          { name: "阜阳", count: "15,200" },
        ],
      },
      {
        name: "福建",
        count: "134,200",
        cities: [
          { name: "福州", count: "32,500" },
          { name: "厦门", count: "28,600" },
          { name: "泉州", count: "25,800" },
          { name: "漳州", count: "12,500" },
        ],
      },
      {
        name: "江西",
        count: "98,500",
        cities: [
          { name: "南昌", count: "28,600" },
          { name: "赣州", count: "15,200" },
          { name: "九江", count: "12,500" },
          { name: "上饶", count: "10,800" },
        ],
      },
      {
        name: "山东",
        count: "256,800",
        cities: [
          { name: "济南", count: "38,500" },
          { name: "青岛", count: "48,600" },
          { name: "烟台", count: "28,500" },
          { name: "潍坊", count: "25,600" },
          { name: "临沂", count: "22,500" },
          { name: "济宁", count: "18,600" },
        ],
      },
    ],
  },
  {
    name: "华中",
    provinces: [
      {
        name: "河南",
        count: "198,600",
        cities: [
          { name: "郑州", count: "45,600" },
          { name: "洛阳", count: "22,500" },
          { name: "南阳", count: "18,600" },
          { name: "新乡", count: "15,200" },
          { name: "周口", count: "14,500" },
        ],
      },
      {
        name: "湖北",
        count: "167,500",
        cities: [
          { name: "武汉", count: "58,600" },
          { name: "宜昌", count: "18,500" },
          { name: "襄阳", count: "16,200" },
          { name: "荆州", count: "12,500" },
        ],
      },
      {
        name: "湖南",
        count: "156,200",
        cities: [
          { name: "长沙", count: "42,500" },
          { name: "株洲", count: "15,600" },
          { name: "湘潭", count: "12,500" },
          { name: "衡阳", count: "14,200" },
          { name: "岳阳", count: "12,800" },
        ],
      },
    ],
  },
  {
    name: "华南",
    provinces: [
      {
        name: "广东",
        count: "356,800",
        cities: [
          { name: "广州", count: "68,500" },
          { name: "深圳", count: "72,600" },
          { name: "东莞", count: "45,800" },
          { name: "佛山", count: "38,500" },
          { name: "中山", count: "22,600" },
          { name: "珠海", count: "18,500" },
        ],
      },
      {
        name: "广西",
        count: "112,500",
        cities: [
          { name: "南宁", count: "32,500" },
          { name: "柳州", count: "18,600" },
          { name: "桂林", count: "15,200" },
          { name: "玉林", count: "12,500" },
        ],
      },
      {
        name: "海南",
        count: "45,600",
        cities: [
          { name: "海口", count: "22,500" },
          { name: "三亚", count: "12,600" },
          { name: "儋州", count: "5,800" },
        ],
      },
    ],
  },
  {
    name: "西南",
    provinces: [
      {
        name: "重庆",
        count: "89,600",
        cities: [
          { name: "渝中区", count: "8,500" },
          { name: "江北区", count: "12,600" },
          { name: "南岸区", count: "10,800" },
          { name: "九龙坡区", count: "15,200" },
          { name: "渝北区", count: "18,500" },
        ],
      },
      {
        name: "四川",
        count: "178,500",
        cities: [
          { name: "成都", count: "58,600" },
          { name: "绵阳", count: "18,500" },
          { name: "德阳", count: "12,600" },
          { name: "宜宾", count: "10,800" },
          { name: "南充", count: "12,500" },
        ],
      },
      {
        name: "贵州",
        count: "78,600",
        cities: [
          { name: "贵阳", count: "28,500" },
          { name: "遵义", count: "15,600" },
          { name: "六盘水", count: "8,500" },
        ],
      },
      {
        name: "云南",
        count: "98,200",
        cities: [
          { name: "昆明", count: "35,600" },
          { name: "曲靖", count: "12,500" },
          { name: "大理", count: "8,600" },
          { name: "红河", count: "10,500" },
        ],
      },
      {
        name: "西藏",
        count: "12,500",
        cities: [
          { name: "拉萨", count: "6,500" },
          { name: "日喀则", count: "2,800" },
          { name: "林芝", count: "1,500" },
        ],
      },
    ],
  },
  {
    name: "西北",
    provinces: [
      {
        name: "陕西",
        count: "98,600",
        cities: [
          { name: "西安", count: "42,500" },
          { name: "咸阳", count: "12,600" },
          { name: "宝鸡", count: "10,500" },
          { name: "渭南", count: "8,600" },
        ],
      },
      {
        name: "甘肃",
        count: "56,800",
        cities: [
          { name: "兰州", count: "22,500" },
          { name: "天水", count: "8,600" },
          { name: "白银", count: "5,800" },
        ],
      },
      {
        name: "青海",
        count: "23,500",
        cities: [
          { name: "西宁", count: "15,600" },
          { name: "海东", count: "3,500" },
        ],
      },
      {
        name: "宁夏",
        count: "28,600",
        cities: [
          { name: "银川", count: "15,800" },
          { name: "石嘴山", count: "5,600" },
          { name: "吴忠", count: "3,800" },
        ],
      },
      {
        name: "新疆",
        count: "67,800",
        cities: [
          { name: "乌鲁木齐", count: "28,500" },
          { name: "昌吉", count: "8,600" },
          { name: "伊犁", count: "6,500" },
          { name: "喀什", count: "5,800" },
        ],
      },
    ],
  },
  {
    name: "东北",
    provinces: [
      {
        name: "辽宁",
        count: "145,600",
        cities: [
          { name: "沈阳", count: "42,500" },
          { name: "大连", count: "38,600" },
          { name: "鞍山", count: "12,500" },
          { name: "抚顺", count: "8,600" },
        ],
      },
      {
        name: "吉林",
        count: "78,500",
        cities: [
          { name: "长春", count: "32,500" },
          { name: "吉林市", count: "15,600" },
          { name: "四平", count: "8,500" },
        ],
      },
      {
        name: "黑龙江",
        count: "89,600",
        cities: [
          { name: "哈尔滨", count: "38,500" },
          { name: "齐齐哈尔", count: "12,600" },
          { name: "大庆", count: "10,500" },
          { name: "牡丹江", count: "8,600" },
        ],
      },
    ],
  },
];

export const dataSources = [
  { id: "business", name: "工商信息", count: "1,850,000+" },
  { id: "b2b", name: "B2B平台", count: "920,000+" },
  { id: "social", name: "社交媒体", count: "650,000+" },
  { id: "bidding", name: "招投标", count: "480,000+" },
];

export interface Contact {
  type: "phone" | "email" | "address";
  value: string;
  source: string;
}

export interface Enterprise {
  id: string;
  name: string;
  category: string;
  province: string;
  city: string;
  updateTime: string;
  contacts: Contact[];
  totalContacts: number;
  // 详情页扩展字段
  address?: string;
  description?: string;
  establishedYear?: string;
  registeredCapital?: string;
  legalPerson?: string;
  businessScope?: string;
  relatedEnterprises?: string[];
}

// 模拟企业数据
export const mockEnterprises: Enterprise[] = [
  {
    id: "1",
    name: "北京协和医院",
    category: "医疗机构",
    province: "北京",
    city: "东城区",
    updateTime: "2024-01-15",
    contacts: [
      { type: "phone", value: "010-6915****", source: "工商信息" },
      { type: "phone", value: "010-6529****", source: "社交媒体" },
      { type: "email", value: "****@pumch.cn", source: "工商信息" },
      { type: "phone", value: "010-6915****", source: "招投标" },
      { type: "email", value: "****@pumc.edu.cn", source: "B2B平台" },
      { type: "address", value: "北京市东城区帅府园1号", source: "工商信息" },
      { type: "phone", value: "010-6915****", source: "B2B平台" },
      { type: "email", value: "****@cams.cn", source: "社交媒体" },
    ],
    totalContacts: 8,
    address: "北京市东城区帅府园1号",
    description: "北京协和医院是一所位于北京市东城区，集医疗、科研、教学为一体的大型综合医院。是国家卫生健康委员会指定的全国疑难重症诊治指导中心。",
    establishedYear: "1921",
    legalPerson: "张抒扬",
    businessScope: "医疗服务、健康管理、医学科研、医学教育",
    relatedEnterprises: ["中国医学科学院", "北京协和医学院", "协和医院西院"],
  },
  {
    id: "2",
    name: "上海交通大学",
    category: "学校机构",
    province: "上海",
    city: "闵行区",
    updateTime: "2024-01-14",
    contacts: [
      { type: "phone", value: "021-5474****", source: "工商信息" },
      { type: "email", value: "****@sjtu.edu.cn", source: "B2B平台" },
      { type: "address", value: "上海市闵行区东川路800号", source: "工商信息" },
      { type: "phone", value: "021-3420****", source: "社交媒体" },
      { type: "email", value: "****@sjtu.org", source: "招投标" },
    ],
    totalContacts: 5,
    address: "上海市闵行区东川路800号",
    description: "上海交通大学是中国历史最悠久、享誉海内外的著名高等学府之一，是教育部直属并与上海市共建的全国重点大学。",
    establishedYear: "1896",
    legalPerson: "杨振斌",
    businessScope: "高等教育、科学研究、社会服务、文化传承",
    relatedEnterprises: ["上海交大医学院", "上海交大安泰经管学院", "上海交大附属中学"],
  },
  {
    id: "3",
    name: "日立电梯（中国）有限公司",
    category: "电梯企业",
    province: "广东",
    city: "广州",
    updateTime: "2024-01-15",
    contacts: [
      { type: "phone", value: "020-8228****", source: "工商信息" },
      { type: "phone", value: "400-888-****", source: "B2B平台" },
      { type: "email", value: "****@hitachi-lift.cn", source: "B2B平台" },
      { type: "address", value: "广州市天河区天河北路233号", source: "工商信息" },
      { type: "phone", value: "020-8550****", source: "招投标" },
      { type: "email", value: "****@hitachi.cn", source: "社交媒体" },
      { type: "phone", value: "020-3832****", source: "社交媒体" },
      { type: "email", value: "****@hitachi-elv.com", source: "招投标" },
      { type: "phone", value: "400-810-****", source: "B2B平台" },
      { type: "phone", value: "020-8228****", source: "招投标" },
      { type: "email", value: "****@hitachi-gd.cn", source: "B2B平台" },
      { type: "phone", value: "020-3815****", source: "社交媒体" },
    ],
    totalContacts: 12,
    address: "广州市天河区天河北路233号中信广场",
    description: "日立电梯（中国）有限公司成立于1995年，是日立集团在中国设立的电梯、自动扶梯及相关设备的生产、销售、安装和维修保养服务企业。",
    establishedYear: "1995",
    registeredCapital: "1.5亿美元",
    legalPerson: "水本真治",
    businessScope: "电梯、自动扶梯、自动人行道的生产、销售、安装、维修保养",
    relatedEnterprises: ["日立集团", "日立楼宇技术", "日立电梯上海分公司"],
  },
  {
    id: "4",
    name: "迈瑞医疗国际股份有限公司",
    category: "医疗设备",
    province: "广东",
    city: "深圳",
    updateTime: "2024-01-15",
    contacts: [
      { type: "phone", value: "0755-8188****", source: "工商信息" },
      { type: "phone", value: "0755-2694****", source: "招投标" },
      { type: "email", value: "****@mindray.com", source: "招投标" },
      { type: "address", value: "深圳市南山区高新技术产业园区", source: "工商信息" },
      { type: "phone", value: "400-700-****", source: "B2B平台" },
      { type: "email", value: "****@mindray.cn", source: "社交媒体" },
      { type: "phone", value: "0755-2694****", source: "社交媒体" },
      { type: "email", value: "****@mindray.com.cn", source: "B2B平台" },
      { type: "phone", value: "0755-8188****", source: "B2B平台" },
      { type: "email", value: "****@sz-mindray.com", source: "招投标" },
      { type: "phone", value: "0755-2697****", source: "招投标" },
      { type: "email", value: "****@mindray.hk", source: "社交媒体" },
      { type: "phone", value: "0755-2690****", source: "B2B平台" },
      { type: "email", value: "****@mr-medical.com", source: "招投标" },
      { type: "address", value: "深圳市光明区新湖街道迈瑞路1号", source: "B2B平台" },
    ],
    totalContacts: 15,
    address: "深圳市南山区高新技术产业园区科技南十二路迈瑞大厦",
    description: "迈瑞医疗是全球领先的医疗器械与解决方案供应商，主要从事生命信息与支持、体外诊断、医学影像三大领域医疗器械的研发、制造和营销。",
    establishedYear: "1991",
    registeredCapital: "12.16亿元",
    legalPerson: "李西廷",
    businessScope: "医疗器械研发、生产、销售；医疗软件开发；技术咨询服务",
    relatedEnterprises: ["迈瑞北美公司", "迈瑞欧洲公司", "深迈医疗"],
  },
  {
    id: "5",
    name: "清华大学附属中学",
    category: "学校机构",
    province: "北京",
    city: "海淀区",
    updateTime: "2024-01-13",
    contacts: [
      { type: "phone", value: "010-6279****", source: "工商信息" },
    ],
    totalContacts: 1,
  },
  {
    id: "6",
    name: "通力电梯有限公司",
    category: "电梯企业",
    province: "江苏",
    city: "昆山",
    updateTime: "2024-01-14",
    contacts: [
      { type: "phone", value: "0512-5731****", source: "工商信息" },
      { type: "phone", value: "400-820-****", source: "B2B平台" },
      { type: "email", value: "****@kone.com", source: "B2B平台" },
    ],
    totalContacts: 9,
  },
  {
    id: "7",
    name: "浙江大学医学院附属第一医院",
    category: "医疗机构",
    province: "浙江",
    city: "杭州",
    updateTime: "2024-01-15",
    contacts: [
      { type: "phone", value: "0571-8723****", source: "工商信息" },
      { type: "phone", value: "0571-8706****", source: "社交媒体" },
    ],
    totalContacts: 6,
  },
  {
    id: "8",
    name: "鱼跃医疗器械股份有限公司",
    category: "医疗设备",
    province: "江苏",
    city: "丹阳",
    updateTime: "2024-01-12",
    contacts: [
      { type: "phone", value: "0511-8696****", source: "工商信息" },
      { type: "email", value: "****@yuyue.com.cn", source: "招投标" },
    ],
    totalContacts: 7,
  },
  {
    id: "9",
    name: "三菱电梯有限公司",
    category: "电梯企业",
    province: "上海",
    city: "闵行区",
    updateTime: "2024-01-15",
    contacts: [
      { type: "phone", value: "021-5496****", source: "工商信息" },
      { type: "phone", value: "400-889-****", source: "社交媒体" },
      { type: "email", value: "****@china-mitsubishi.com", source: "工商信息" },
    ],
    totalContacts: 11,
  },
  {
    id: "10",
    name: "复旦大学",
    category: "学校机构",
    province: "上海",
    city: "杨浦区",
    updateTime: "2024-01-14",
    contacts: [
      { type: "phone", value: "021-6564****", source: "工商信息" },
      { type: "email", value: "****@fudan.edu.cn", source: "工商信息" },
    ],
    totalContacts: 4,
  },
  {
    id: "11",
    name: "华西医院",
    category: "医疗机构",
    province: "四川",
    city: "成都",
    updateTime: "2024-01-13",
    contacts: [
      { type: "phone", value: "028-8542****", source: "工商信息" },
      { type: "phone", value: "028-8542****", source: "社交媒体" },
    ],
    totalContacts: 5,
  },
  {
    id: "12",
    name: "奥的斯电梯（中国）有限公司",
    category: "电梯企业",
    province: "天津",
    city: "滨海新区",
    updateTime: "2024-01-15",
    contacts: [
      { type: "phone", value: "022-6628****", source: "工商信息" },
      { type: "phone", value: "400-812-****", source: "B2B平台" },
      { type: "email", value: "****@otis.com", source: "B2B平台" },
    ],
    totalContacts: 10,
  },
];
