/**
 * 地区 URL 使用拼音 slug，避免中文路径。
 * 省与同名市：省级用 `-sheng` 后缀，地级市用 `-shi`（如 吉林省 jilin-sheng，吉林市 jilin-shi）。
 * 直辖市下辖区县：用 `beijing-dongcheng` 形式避免全国重名。
 */
import type { City, Province, Region } from "@/lib/data";
import { regions } from "@/lib/data";

/** 省级（含直辖市省级）path slug */
export const provinceSlugByName: Record<string, string> = {
  北京: "beijing",
  天津: "tianjin",
  河北: "hebei",
  山西: "shanxi",
  内蒙古: "neimenggu",
  上海: "shanghai",
  江苏: "jiangsu",
  浙江: "zhejiang",
  安徽: "anhui",
  福建: "fujian",
  江西: "jiangxi",
  山东: "shandong",
  河南: "henan",
  湖北: "hubei",
  湖南: "hunan",
  广东: "guangdong",
  广西: "guangxi",
  海南: "hainan",
  重庆: "chongqing",
  四川: "sichuan",
  贵州: "guizhou",
  云南: "yunnan",
  西藏: "xizang",
  陕西: "shaanxi",
  甘肃: "gansu",
  青海: "qinghai",
  宁夏: "ningxia",
  新疆: "xinjiang",
  辽宁: "liaoning",
  吉林: "jilin-sheng",
  黑龙江: "heilongjiang",
};

/** 城市 / 区县 path slug（全局唯一）；键为「省名|区县名」 */
const citySlugKey: Record<string, string> = {
  "北京|东城区": "beijing-dongcheng",
  "北京|西城区": "beijing-xicheng",
  "北京|朝阳区": "beijing-chaoyang",
  "北京|海淀区": "beijing-haidian",
  "北京|丰台区": "beijing-fengtai",
  "北京|通州区": "beijing-tongzhou",
  "北京|大兴区": "beijing-daxing",
  "北京|顺义区": "beijing-shunyi",
  "天津|和平区": "tianjin-heping",
  "天津|河东区": "tianjin-hedong",
  "天津|河西区": "tianjin-hexi",
  "天津|南开区": "tianjin-nankai",
  "天津|河北区": "tianjin-hebei-qu",
  "天津|滨海新区": "tianjin-binhai",
  "河北|石家庄": "shijiazhuang",
  "河北|唐山": "tangshan",
  "河北|保定": "baoding",
  "河北|邯郸": "handan",
  "河北|廊坊": "langfang",
  "河北|沧州": "cangzhou",
  "山西|太原": "taiyuan",
  "山西|大同": "datong",
  "山西|运城": "yuncheng",
  "山西|临汾": "linfen",
  "山西|晋中": "jinzhong",
  "内蒙古|呼和浩特": "huhehaote",
  "内蒙古|包头": "baotou",
  "内蒙古|鄂尔多斯": "eerduosi",
  "内蒙古|赤峰": "chifeng",
  "上海|浦东新区": "shanghai-pudong",
  "上海|黄浦区": "shanghai-huangpu",
  "上海|徐汇区": "shanghai-xuhui",
  "上海|静安区": "shanghai-jingan",
  "上海|长宁区": "shanghai-changning",
  "上海|闵行区": "shanghai-minhang",
  "江苏|南京": "nanjing",
  "江苏|苏州": "suzhou",
  "江苏|无锡": "wuxi",
  "江苏|常州": "changzhou",
  "江苏|南通": "nantong",
  "江苏|徐州": "xuzhou",
  "浙江|杭州": "hangzhou",
  "浙江|宁波": "ningbo",
  "浙江|温州": "wenzhou",
  "浙江|嘉兴": "jiaxing",
  "浙江|绍兴": "shaoxing",
  "浙江|金华": "jinhua",
  "安徽|合肥": "hefei",
  "安徽|芜湖": "wuhu",
  "安徽|蚌埠": "bengbu",
  "安徽|阜阳": "fuyang",
  "福建|福州": "fuzhou",
  "福建|厦门": "xiamen",
  "福建|泉州": "quanzhou",
  "福建|漳州": "zhangzhou",
  "江西|南昌": "nanchang",
  "江西|赣州": "ganzhou",
  "江西|九江": "jiujiang",
  "江西|上饶": "shangrao",
  "山东|济南": "jinan",
  "山东|青岛": "qingdao",
  "山东|烟台": "yantai",
  "山东|潍坊": "weifang",
  "山东|临沂": "linyi",
  "山东|济宁": "jining",
  "河南|郑州": "zhengzhou",
  "河南|洛阳": "luoyang",
  "河南|南阳": "nanyang",
  "河南|新乡": "xinxiang",
  "河南|周口": "zhoukou",
  "湖北|武汉": "wuhan",
  "湖北|宜昌": "yichang",
  "湖北|襄阳": "xiangyang",
  "湖北|荆州": "jingzhou",
  "湖南|长沙": "changsha",
  "湖南|株洲": "zhuzhou",
  "湖南|湘潭": "xiangtan",
  "湖南|衡阳": "hengyang",
  "湖南|岳阳": "yueyang",
  "广东|广州": "guangzhou",
  "广东|深圳": "shenzhen",
  "广东|东莞": "dongguan",
  "广东|佛山": "foshan",
  "广东|中山": "zhongshan",
  "广东|珠海": "zhuhai",
  "广西|南宁": "nanning",
  "广西|柳州": "liuzhou",
  "广西|桂林": "guilin",
  "广西|玉林": "yulin-gx",
  "海南|海口": "haikou",
  "海南|三亚": "sanya",
  "海南|儋州": "danzhou",
  "重庆|渝中区": "chongqing-yuzhong",
  "重庆|江北区": "chongqing-jiangbei",
  "重庆|南岸区": "chongqing-nanan",
  "重庆|九龙坡区": "chongqing-jiulongpo",
  "重庆|渝北区": "chongqing-yubei",
  "四川|成都": "chengdu",
  "四川|绵阳": "mianyang",
  "四川|德阳": "deyang",
  "四川|宜宾": "yibin",
  "四川|南充": "nanchong",
  "贵州|贵阳": "guiyang",
  "贵州|遵义": "zunyi",
  "贵州|六盘水": "liupanshui",
  "云南|昆明": "kunming",
  "云南|曲靖": "qujing",
  "云南|大理": "dali",
  "云南|红河": "honghe",
  "西藏|拉萨": "lasa",
  "西藏|日喀则": "rikaze",
  "西藏|林芝": "linzhi",
  "陕西|西安": "xian",
  "陕西|咸阳": "xianyang",
  "陕西|宝鸡": "baoji",
  "陕西|渭南": "weinan",
  "甘肃|兰州": "lanzhou",
  "甘肃|天水": "tianshui",
  "甘肃|白银": "baiyin",
  "青海|西宁": "xining",
  "青海|海东": "haidong",
  "宁夏|银川": "yinchuan",
  "宁夏|石嘴山": "shizuishan",
  "宁夏|吴忠": "wuzhong",
  "新疆|乌鲁木齐": "wulumuqi",
  "新疆|昌吉": "changji",
  "新疆|伊犁": "yili",
  "新疆|喀什": "kashi",
  "辽宁|沈阳": "shenyang",
  "辽宁|大连": "dalian",
  "辽宁|鞍山": "anshan",
  "辽宁|抚顺": "fushun",
  "吉林|长春": "changchun",
  "吉林|吉林市": "jilin-shi",
  "吉林|四平": "siping",
  "黑龙江|哈尔滨": "haerbin",
  "黑龙江|齐齐哈尔": "qiqihaer",
  "黑龙江|大庆": "daqing",
  "黑龙江|牡丹江": "mudanjiang",
};

/** 未在映射表中的名称：生成仅含 [a-z0-9-] 的稳定 slug，避免中文出现在 URL */
function asciiSlugSegment(label: string): string {
  let h = 5381;
  for (let i = 0; i < label.length; i++) {
    h = ((h << 5) + h) ^ label.charCodeAt(i);
  }
  return (h >>> 0).toString(36);
}

export function getProvinceSlug(provinceName: string): string {
  const mapped = provinceSlugByName[provinceName];
  if (mapped) return mapped;
  return `p-${asciiSlugSegment(provinceName)}`;
}

export function getCitySlug(provinceName: string, cityName: string): string {
  const key = `${provinceName}|${cityName}`;
  const mapped = citySlugKey[key];
  if (mapped) return mapped;
  return `${getProvinceSlug(provinceName)}-c-${asciiSlugSegment(cityName)}`;
}

export type ResolvedRegion =
  | {
      kind: "province";
      province: Province;
      parentRegion: Region;
    }
  | {
      kind: "city";
      province: Province;
      city: City;
      parentRegion: Region;
    };

export function resolveRegionFromSlug(slug: string): ResolvedRegion | null {
  for (const region of regions) {
    for (const province of region.provinces) {
      const ps = getProvinceSlug(province.name);
      if (ps === slug) {
        return { kind: "province", province, parentRegion: region };
      }
      for (const city of province.cities) {
        const cs = getCitySlug(province.name, city.name);
        if (cs === slug) {
          return { kind: "city", province, city, parentRegion: region };
        }
      }
    }
  }
  return null;
}

export function getAllRegionStaticSlugs(): string[] {
  const out: string[] = [];
  for (const region of regions) {
    for (const province of region.provinces) {
      out.push(getProvinceSlug(province.name));
      for (const city of province.cities) {
        out.push(getCitySlug(province.name, city.name));
      }
    }
  }
  return out;
}
