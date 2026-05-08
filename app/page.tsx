import type { Metadata } from "next";
import { Header } from "@/components/header";
import { HeroSearch } from "@/components/hero-search";
import { CategoryGrid } from "@/components/category-grid";
import { RegionList } from "@/components/region-list";
import { RecentUpdates } from "@/components/recent-updates";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "企数通 - 全国企业名录一站式查询平台 | 200万+企业联系方式数据库",
  description:
    "企数通是专业的企业名录查询平台，汇集公开渠道企业信息，覆盖学校、医院、电梯、医疗设备等12大行业，提供超过200万家企业的联系方式查询服务。支持按地区、类型快速检索，数据每日更新，助力您的商业决策。",
  keywords: [
    "企业名录",
    "企业查询",
    "联系方式查询",
    "商业数据",
    "学校名录",
    "医院名录",
    "电梯企业",
    "医疗设备企业",
    "B2B数据",
    "企业黄页",
    "公司名录",
    "工商信息查询",
  ],
  openGraph: {
    title: "企数通 - 全国企业名录一站式查询平台",
    description:
      "汇集200万+企业信息，覆盖学校、医院、电梯、医疗设备等12大行业，支持按地区、类型快速检索。",
    type: "website",
    locale: "zh_CN",
  },
};

export default function Home() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://qishutong.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "企数通",
    description: "全国企业名录一站式查询平台",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    publisher: {
      "@type": "Organization",
      name: "企数通",
      description: "专业的企业名录查询服务提供商",
    },
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "企数通",
    description:
      "企数通是专业的企业名录查询平台，提供全国各行业企业联系方式查询服务。",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    sameAs: [],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: "Chinese",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <main className="min-h-screen bg-background">
        <Header />

        {/* 搜索区域 - 核心功能 */}
        <HeroSearch />

        {/* 行业分类导航 - 帮助用户快速定位 */}
        <section aria-labelledby="categories-heading">
          <h2 id="categories-heading" className="sr-only">
            按行业分类浏览企业名录
          </h2>
          <CategoryGrid />
        </section>

        {/* 地区导航 - 全国各省市企业名录 */}
        <section aria-labelledby="regions-heading">
          <h2 id="regions-heading" className="sr-only">
            按地区浏览企业名录
          </h2>
          <RegionList />
        </section>

        {/* 最新更新 - 展示数据活跃度 */}
        <section aria-labelledby="updates-heading">
          <h2 id="updates-heading" className="sr-only">
            企业数据最新更新
          </h2>
          <RecentUpdates />
        </section>

        {/* 平台特色 - 建立信任 */}
        <section aria-labelledby="features-heading">
          <h2 id="features-heading" className="sr-only">
            企数通平台特色与优势
          </h2>
          <Features />
        </section>

        <Footer />
      </main>
    </>
  );
}
