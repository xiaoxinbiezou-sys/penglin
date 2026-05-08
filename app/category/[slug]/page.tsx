import type { Metadata } from "next";
import { Suspense } from "react";
import CategoryPageClient from "./category-page-client";
import { CategorySeoSupplement } from "./category-seo-supplement";
import { categories } from "@/lib/data";
import { getSiteUrl } from "@/lib/site-url";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
};

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const sp = await searchParams;
  const pageRaw = sp.page;
  const pageStr = Array.isArray(pageRaw) ? pageRaw[0] : pageRaw;
  const pageNum = Math.max(1, Number(pageStr) || 1);

  const category = categories.find((c) => c.slug === slug);

  const base = getSiteUrl();
  const path = `/category/${slug}`;
  const canonical =
    pageNum <= 1 ? `${base}${path}` : `${base}${path}?page=${pageNum}`;

  if (!category) {
    return {
      title: "分类不存在",
      robots: { index: false, follow: false },
      alternates: { canonical: `${base}${path}` },
    };
  }

  return {
    title: `${category.name}名录 - ${category.entityCount}家企业联系方式查询`,
    description: `${category.name}企业名录大全，收录${category.entityCount}家${category.description}的联系方式。提供电话、邮箱、地址等详细信息，支持按地区筛选，数据来源于工商信息、B2B平台、招投标等公开渠道。`,
    keywords: [
      `${category.name}名录`,
      `${category.name}企业`,
      `${category.name}联系方式`,
      `${category.name}电话`,
      `${category.name}公司`,
      category.description,
    ],
    openGraph: {
      title: `${category.name}名录 - 企数通`,
      description: `收录${category.entityCount}家${category.name}企业，${category.contactCount}条联系方式，支持按地区、来源筛选。`,
    },
    alternates: { canonical },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <>
      <CategorySeoSupplement categorySlug={slug} />
      <Suspense
        fallback={
          <div className="flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground">
            加载分类页…
          </div>
        }
      >
        <CategoryPageClient categorySlug={slug} />
      </Suspense>
    </>
  );
}
