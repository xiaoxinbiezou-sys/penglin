"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Phone,
  Mail,
  Calendar,
  User,
  Briefcase,
  Lock,
  Clock,
  FileText,
  Share2,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Breadcrumb } from "@/components/breadcrumb";
import { useAuth } from "@/components/auth-provider";
import { MembershipDialog } from "@/components/membership-dialog";
import { mockEnterprises, categories, Contact } from "@/lib/data";
import { revealedContactValue } from "@/lib/contact-reveal";
import { getCitySlug, getProvinceSlug } from "@/lib/region-paths";
import { cn } from "@/lib/utils";

const sourceColors: Record<string, string> = {
  工商信息: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  B2B平台: "bg-green-500/20 text-green-400 border-green-500/30",
  社交媒体: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  招投标: "bg-orange-500/20 text-orange-400 border-orange-500/30",
};

const contactTypeLabels: Record<Contact["type"], string> = {
  phone: "电话",
  email: "邮箱",
  address: "地址",
};

const contactIcons: Record<Contact["type"], typeof Phone> = {
  phone: Phone,
  email: Mail,
  address: MapPin,
};

export default function EnterpriseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const {
    isLoggedIn,
    openLogin,
    tryClaimFreeView,
    canViewFullContacts,
    shouldShowMembershipWall,
    demoCompleteMembership,
    hydrated,
  } = useAuth();
  const [membershipOpen, setMembershipOpen] = useState(false);

  useEffect(() => {
    setMembershipOpen(false);
  }, [id]);

  useEffect(() => {
    if (!hydrated) return;
    if (shouldShowMembershipWall(id)) {
      setMembershipOpen(true);
    }
  }, [id, hydrated, shouldShowMembershipWall]);

  const enterprise = mockEnterprises.find((e) => e.id === id);

  if (!enterprise) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-7xl px-4 py-20 text-center">
          <h1 className="mb-4 text-2xl font-bold text-foreground">
            未找到该企业
          </h1>
          <p className="mb-8 text-muted-foreground">
            您访问的企业信息不存在或已被删除
          </p>
          <Link href="/">
            <Button>返回首页</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const showFullContacts = canViewFullContacts(id);

  const category = categories.find((c) => c.name === enterprise.category);

  // 按来源分组联系方式
  const contactsBySource = enterprise.contacts.reduce(
    (acc, contact) => {
      if (!acc[contact.source]) {
        acc[contact.source] = [];
      }
      acc[contact.source].push(contact);
      return acc;
    },
    {} as Record<string, Contact[]>
  );

  // 相关企业
  const relatedEnterprises = mockEnterprises
    .filter(
      (e) =>
        e.id !== enterprise.id &&
        (e.category === enterprise.category || e.province === enterprise.province)
    )
    .slice(0, 4);

  const openLoginForThisEnterprise = () => {
    openLogin({ unlockEnterpriseId: id });
  };

  const handleRevealContactClick = () => {
    if (!isLoggedIn) {
      openLoginForThisEnterprise();
      return;
    }
    const result = tryClaimFreeView(id);
    if (result === "need-membership") {
      setMembershipOpen(true);
    }
  };

  // 结构化数据
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: enterprise.name,
    description: enterprise.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: enterprise.city,
      addressRegion: enterprise.province,
      addressCountry: "CN",
      streetAddress: enterprise.address,
    },
    foundingDate: enterprise.establishedYear,
    ...(enterprise.legalPerson && { founder: { "@type": "Person", name: enterprise.legalPerson } }),
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* 面包屑导航 */}
        <Breadcrumb
          items={[
            { label: enterprise.category, href: `/category/${category?.slug || ""}` },
            {
              label: enterprise.province,
              href: `/region/${getProvinceSlug(enterprise.province)}`,
            },
            {
              label: enterprise.city,
              href: `/region/${getCitySlug(enterprise.province, enterprise.city)}`,
            },
            { label: enterprise.name },
          ]}
        />

        {/* 返回按钮 */}
        <div className="mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.history.back()}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            返回列表
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* 主要内容区 */}
          <div className="space-y-6 lg:col-span-2">
            {/* 企业基本信息卡片 */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-6 flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-3 flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-lg bg-secondary",
                        category?.color
                      )}
                    >
                      {category && <category.icon className="h-6 w-6" />}
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-foreground">
                        {enterprise.name}
                      </h1>
                      <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2 py-0.5",
                            category?.color,
                            "bg-secondary"
                          )}
                        >
                          {enterprise.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {enterprise.province} · {enterprise.city}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-1.5">
                    <Share2 className="h-4 w-4" />
                    分享
                  </Button>
                </div>
              </div>

              {/* 企业描述 */}
              {enterprise.description && (
                <div className="mb-6">
                  <p className="leading-relaxed text-muted-foreground">
                    {enterprise.description}
                  </p>
                </div>
              )}

              {/* 基本信息表格 */}
              <div className="grid gap-4 rounded-lg border border-border bg-secondary/30 p-4 sm:grid-cols-2">
                {enterprise.establishedYear && (
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="text-xs text-muted-foreground">成立年份</div>
                      <div className="text-sm font-medium text-foreground">
                        {enterprise.establishedYear}年
                      </div>
                    </div>
                  </div>
                )}
                {enterprise.registeredCapital && (
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="text-xs text-muted-foreground">注册资本</div>
                      <div className="text-sm font-medium text-foreground">
                        {enterprise.registeredCapital}
                      </div>
                    </div>
                  </div>
                )}
                {enterprise.legalPerson && (
                  <div className="flex items-center gap-3">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="text-xs text-muted-foreground">法定代表人</div>
                      <div className="text-sm font-medium text-foreground">
                        {enterprise.legalPerson}
                      </div>
                    </div>
                  </div>
                )}
                {enterprise.address && (
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="text-xs text-muted-foreground">注册地址</div>
                      <div className="text-sm font-medium text-foreground">
                        {enterprise.address}
                      </div>
                    </div>
                  </div>
                )}
                {enterprise.businessScope && (
                  <div className="col-span-full flex items-start gap-3">
                    <Briefcase className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="text-xs text-muted-foreground">经营范围</div>
                      <div className="text-sm font-medium text-foreground">
                        {enterprise.businessScope}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 更新时间 */}
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                数据更新于 {enterprise.updateTime}
              </div>
            </div>

            {/* 联系方式卡片 */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                  <Phone className="h-5 w-5 text-primary" />
                  联系方式
                  <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs font-normal text-primary">
                    {enterprise.totalContacts} 条
                  </span>
                </h2>
                {!showFullContacts && (
                  <button
                    type="button"
                    onClick={
                      isLoggedIn
                        ? () => setMembershipOpen(true)
                        : openLoginForThisEnterprise
                    }
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Lock className="h-4 w-4 text-primary" />
                    {isLoggedIn ? "开通会员查看完整信息" : "登录后查看完整信息"}
                  </button>
                )}
              </div>

              {/* 按来源分组展示 */}
              <div className="space-y-4">
                {Object.entries(contactsBySource).map(([source, contacts]) => (
                  <div
                    key={source}
                    className="rounded-lg border border-border bg-secondary/30 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className={cn(
                          "rounded border px-2 py-1 text-sm font-medium",
                          sourceColors[source]
                        )}
                      >
                        {source}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {contacts.length} 条记录
                      </span>
                    </div>
                    <div className="space-y-2">
                      {contacts.map((contact, index) => {
                        const Icon = contactIcons[contact.type];
                        return (
                          <div
                            key={index}
                            className="flex items-center justify-between rounded-md bg-card px-3 py-2"
                          >
                            <div className="flex items-center gap-3">
                              <Icon className="h-4 w-4 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">
                                {contactTypeLabels[contact.type]}
                              </span>
                              <span className="font-mono text-sm text-foreground">
                                {showFullContacts
                                  ? revealedContactValue(contact)
                                  : contact.value}
                              </span>
                            </div>
                            {!showFullContacts && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-7 gap-1.5 text-xs text-primary"
                                onClick={handleRevealContactClick}
                              >
                                <Lock className="h-3 w-3" />
                                查看完整
                              </Button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* 登录 / 注册引导（与「查看完整」共用同一弹窗） */}
              {!showFullContacts && (
                <div className="mt-4 rounded-lg border border-primary/30 bg-primary/10 p-4">
                  <div className="flex items-start gap-3">
                    <Lock className="mt-0.5 h-5 w-5 text-primary" />
                    <div className="flex-1">
                      <h3 className="mb-1 font-medium text-foreground">
                        {isLoggedIn
                          ? "今日免费名额已用于其他企业"
                          : "登录后查看完整联系方式"}
                      </h3>
                      <p className="mb-3 text-sm text-muted-foreground">
                        {isLoggedIn
                          ? "每位注册用户每日可免费完整查看 1 家企业；查看本企业需开通会员。次日将重新获得 1 次免费额度。"
                          : `注册登录即可占用当日免费名额，查看该企业全部 ${enterprise.totalContacts} 条联系方式（演示环境任意验证码即可登录）。`}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {!isLoggedIn ? (
                          <>
                            <Button
                              size="sm"
                              type="button"
                              onClick={openLoginForThisEnterprise}
                            >
                              立即登录
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              type="button"
                              onClick={openLoginForThisEnterprise}
                            >
                              免费注册
                            </Button>
                          </>
                        ) : (
                          <Button
                            size="sm"
                            type="button"
                            onClick={() => setMembershipOpen(true)}
                          >
                            开通会员
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 右侧边栏 */}
          <div className="space-y-6">
            {/* 数据统计卡片 */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-4 font-semibold text-foreground">数据概览</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2">
                  <span className="text-sm text-muted-foreground">联系方式总数</span>
                  <span className="font-mono font-semibold text-primary">
                    {enterprise.totalContacts}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2">
                  <span className="text-sm text-muted-foreground">信息来源</span>
                  <span className="font-mono font-semibold text-foreground">
                    {Object.keys(contactsBySource).length}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2">
                  <span className="text-sm text-muted-foreground">最近更新</span>
                  <span className="text-sm text-foreground">
                    {enterprise.updateTime}
                  </span>
                </div>
              </div>
            </div>

            {/* 关联企业 */}
            {enterprise.relatedEnterprises &&
              enterprise.relatedEnterprises.length > 0 && (
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="mb-4 font-semibold text-foreground">关联企业</h3>
                  <div className="space-y-2">
                    {enterprise.relatedEnterprises.map((name, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                      >
                        <Building2 className="h-4 w-4" />
                        {name}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* 相似企业推荐 */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-4 font-semibold text-foreground">相似企业</h3>
              <div className="space-y-3">
                {relatedEnterprises.map((e) => (
                  <Link
                    key={e.id}
                    href={`/enterprise/${e.id}`}
                    className="group block rounded-lg border border-border bg-secondary/30 p-3 transition-colors hover:border-primary/50 hover:bg-secondary"
                  >
                    <div className="mb-1 font-medium text-foreground group-hover:text-primary">
                      {e.name}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{e.category}</span>
                      <span>·</span>
                      <span>{e.province}</span>
                      <span>·</span>
                      <span>{e.totalContacts} 条联系方式</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* 数据说明 */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-3 flex items-center gap-2 font-semibold text-foreground">
                <FileText className="h-4 w-4 text-muted-foreground" />
                数据说明
              </h3>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 rounded-full bg-muted-foreground" />
                  本页信息来源于公开渠道，仅供参考
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 rounded-full bg-muted-foreground" />
                  联系方式均已脱敏处理，登录后可查看完整信息
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 rounded-full bg-muted-foreground" />
                  如信息有误，请联系我们更正
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* SEO 底部内容 - 相关搜索 */}
      <section className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="prose prose-sm prose-invert max-w-none">
            <h2 className="mb-4 text-lg font-semibold text-foreground">
              相关搜索
            </h2>
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/search?q=${encodeURIComponent(enterprise.name)}`}
                className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {enterprise.name}联系方式
              </Link>
              <Link
                href={`/category/${category?.slug}`}
                className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {enterprise.category}名录
              </Link>
              <Link
                href={`/region/${getProvinceSlug(enterprise.province)}`}
                className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {enterprise.province}企业名录
              </Link>
              <span className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-muted-foreground">
                {enterprise.province}{enterprise.category}
              </span>
              <Link
                href={`/region/${getCitySlug(enterprise.province, enterprise.city)}`}
                className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {enterprise.city}企业
              </Link>
            </div>

            <div className="mt-6 text-sm text-muted-foreground">
              <p>
                {enterprise.name}位于{enterprise.province}{enterprise.city}，
                是一家{enterprise.category}企业。
                {enterprise.description && ` ${enterprise.description}`}
                企数通为您提供该企业的{enterprise.totalContacts}条联系方式，
                包括电话、邮箱、地址等详细信息，数据来源于工商信息、B2B平台、招投标等公开渠道。
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <MembershipDialog
        open={membershipOpen}
        onOpenChange={setMembershipOpen}
        onDemoPaid={demoCompleteMembership}
      />
    </div>
  );
}
