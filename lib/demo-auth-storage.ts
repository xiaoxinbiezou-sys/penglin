/**
 * 浏览器本地演示：登录态、每日 1 次免费完整查看、付费会员标记。
 * 接入真实鉴权后可删除或替换为服务端会话。
 */
export const DEMO_AUTH_STORAGE_KEY = "qst_demo_auth_v1";

export type DemoAuthPersist = {
  loggedIn: boolean;
  /** 与 unlockEnterpriseId 对应的自然日 YYYY-MM-DD（本地） */
  day: string | null;
  /** 当日已消耗免费完整查看的企业 ID */
  unlockEnterpriseId: string | null;
  paidMember: boolean;
};

const defaultPersist: DemoAuthPersist = {
  loggedIn: false,
  day: null,
  unlockEnterpriseId: null,
  paidMember: false,
};

export function demoTodayStr(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function readDemoAuthRaw(): DemoAuthPersist {
  if (typeof window === "undefined") return { ...defaultPersist };
  try {
    const s = window.localStorage.getItem(DEMO_AUTH_STORAGE_KEY);
    if (!s) return { ...defaultPersist };
    const j = JSON.parse(s) as Partial<DemoAuthPersist>;
    return {
      loggedIn: !!j.loggedIn,
      day: typeof j.day === "string" ? j.day : null,
      unlockEnterpriseId:
        typeof j.unlockEnterpriseId === "string" ? j.unlockEnterpriseId : null,
      paidMember: !!j.paidMember,
    };
  } catch {
    return { ...defaultPersist };
  }
}

/** 按自然日滚动：非当日则视为今日尚未占用免费名额 */
export function readDemoAuthNormalized(): DemoAuthPersist {
  const raw = readDemoAuthRaw();
  const today = demoTodayStr();
  if (!raw.loggedIn) {
    return { ...defaultPersist };
  }
  if (raw.day !== today) {
    return {
      loggedIn: true,
      day: null,
      unlockEnterpriseId: null,
      paidMember: raw.paidMember,
    };
  }
  return {
    loggedIn: true,
    day: raw.day,
    unlockEnterpriseId: raw.unlockEnterpriseId,
    paidMember: raw.paidMember,
  };
}

export function writeDemoAuth(p: DemoAuthPersist): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(DEMO_AUTH_STORAGE_KEY, JSON.stringify(p));
}
