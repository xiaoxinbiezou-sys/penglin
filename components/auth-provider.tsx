"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { LoginDialog } from "@/components/login-dialog";
import {
  demoTodayStr,
  readDemoAuthNormalized,
  readDemoAuthRaw,
  writeDemoAuth,
  type DemoAuthPersist,
} from "@/lib/demo-auth-storage";

type OpenLoginOpts = {
  /** 从企业详情页唤起并完成登录时，占用当日免费名额到该企业 */
  unlockEnterpriseId?: string | null;
};

type AuthContextValue = {
  hydrated: boolean;
  persist: DemoAuthPersist;
  isLoggedIn: boolean;
  paidMember: boolean;
  /** 今日免费完整查看已绑定的企业 ID（null 表示今日尚未占用） */
  todayFreeUnlockEnterpriseId: string | null;
  openLogin: (opts?: OpenLoginOpts) => void;
  /** 已登录用户在本页点击「查看完整」时尝试占用当日免费名额 */
  tryClaimFreeView: (enterpriseId: string) => "ok" | "need-membership";
  canViewFullContacts: (enterpriseId: string) => boolean;
  /** 已登录且今日名额已在其他企业占用，当前企业需会员 */
  shouldShowMembershipWall: (enterpriseId: string) => boolean;
  /** 演示：支付成功，解锁全部企业完整联系方式 */
  demoCompleteMembership: () => void;
  logoutDemo: () => void;
  refreshFromStorage: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function mergeOnDemoLogin(
  raw: DemoAuthPersist,
  pendingUnlockId: string | null
): DemoAuthPersist {
  const today = demoTodayStr();
  let next: DemoAuthPersist = { ...raw, loggedIn: true };
  if (!pendingUnlockId) {
    if (raw.day !== today) {
      next = { ...next, day: null, unlockEnterpriseId: null };
    }
    writeDemoAuth(next);
    return next;
  }
  if (raw.day !== today) {
    next = {
      ...next,
      day: today,
      unlockEnterpriseId: pendingUnlockId,
    };
  } else if (
    raw.unlockEnterpriseId === null ||
    raw.unlockEnterpriseId === pendingUnlockId
  ) {
    next = {
      ...next,
      day: today,
      unlockEnterpriseId: pendingUnlockId,
    };
  }
  writeDemoAuth(next);
  return next;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [persist, setPersist] = useState<DemoAuthPersist>(() => ({
    loggedIn: false,
    day: null,
    unlockEnterpriseId: null,
    paidMember: false,
  }));
  const [hydrated, setHydrated] = useState(false);
  const pendingUnlockRef = useRef<string | null>(null);

  const refreshFromStorage = useCallback(() => {
    setPersist(readDemoAuthNormalized());
  }, []);

  useEffect(() => {
    setPersist(readDemoAuthNormalized());
    setHydrated(true);
  }, []);

  const normalized = useMemo(
    () => (hydrated ? readDemoAuthNormalized() : persist),
    [hydrated, persist]
  );

  const handleDemoLoginSuccess = useCallback(() => {
    const raw = readDemoAuthRaw();
    const pending = pendingUnlockRef.current;
    pendingUnlockRef.current = null;
    mergeOnDemoLogin(raw, pending);
    setPersist(readDemoAuthNormalized());
    setLoginOpen(false);
  }, []);

  const openLogin = useCallback((opts?: OpenLoginOpts) => {
    pendingUnlockRef.current =
      opts?.unlockEnterpriseId === undefined
        ? null
        : opts.unlockEnterpriseId ?? null;
    setLoginOpen(true);
  }, []);

  const tryClaimFreeView = useCallback(
    (enterpriseId: string): "ok" | "need-membership" => {
      const cur = readDemoAuthNormalized();
      if (!cur.loggedIn || cur.paidMember) return "ok";
      const today = demoTodayStr();
      if (cur.unlockEnterpriseId === enterpriseId) return "ok";
      if (cur.unlockEnterpriseId === null) {
        const raw = readDemoAuthRaw();
        writeDemoAuth({
          ...raw,
          loggedIn: true,
          day: today,
          unlockEnterpriseId: enterpriseId,
        });
        refreshFromStorage();
        return "ok";
      }
      return "need-membership";
    },
    [refreshFromStorage]
  );

  const canViewFullContacts = useCallback(
    (enterpriseId: string): boolean => {
      const cur = readDemoAuthNormalized();
      if (!cur.loggedIn) return false;
      if (cur.paidMember) return true;
      return cur.unlockEnterpriseId === enterpriseId;
    },
    [persist]
  );

  const shouldShowMembershipWall = useCallback(
    (enterpriseId: string): boolean => {
      const cur = readDemoAuthNormalized();
      if (!cur.loggedIn || cur.paidMember) return false;
      if (cur.day !== demoTodayStr() || cur.unlockEnterpriseId === null) {
        return false;
      }
      return cur.unlockEnterpriseId !== enterpriseId;
    },
    [persist]
  );

  const demoCompleteMembership = useCallback(() => {
    const cur = readDemoAuthRaw();
    writeDemoAuth({ ...cur, paidMember: true });
    refreshFromStorage();
  }, [refreshFromStorage]);

  const logoutDemo = useCallback(() => {
    writeDemoAuth({
      loggedIn: false,
      day: null,
      unlockEnterpriseId: null,
      paidMember: false,
    });
    refreshFromStorage();
  }, [refreshFromStorage]);

  const value = useMemo<AuthContextValue>(
    () => ({
      hydrated,
      persist: normalized,
      isLoggedIn: normalized.loggedIn,
      paidMember: normalized.paidMember,
      todayFreeUnlockEnterpriseId: normalized.unlockEnterpriseId,
      openLogin,
      tryClaimFreeView,
      canViewFullContacts,
      shouldShowMembershipWall,
      demoCompleteMembership,
      logoutDemo,
      refreshFromStorage,
    }),
    [
      hydrated,
      normalized,
      openLogin,
      tryClaimFreeView,
      canViewFullContacts,
      shouldShowMembershipWall,
      demoCompleteMembership,
      logoutDemo,
      refreshFromStorage,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      <LoginDialog
        open={loginOpen}
        onOpenChange={(o) => {
          if (!o) pendingUnlockRef.current = null;
          setLoginOpen(o);
        }}
        onDemoLoginSuccess={handleDemoLoginSuccess}
      />
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
