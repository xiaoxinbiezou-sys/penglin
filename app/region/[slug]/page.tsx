import type { Metadata } from "next";
import { Suspense } from "react";
import RegionPageClient from "./region-page-client";
import { RegionSeoSupplement } from "./region-seo-supplement";
import {
  getAllRegionStaticSlugs,
  resolveRegionFromSlug,
} from "@/lib/region-paths";
import { getSiteUrl } from "@/lib/site-url";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
};

export async function generateStaticParams() {
  return getAllRegionStaticSlugs().map((slug) => ({ slug }));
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

  const base = getSiteUrl();
  const path = `/region/${slug}`;
  const canonical =
    pageNum <= 1 ? `${base}${path}` : `${base}${path}?page=${pageNum}`;

  const resolved = resolveRegionFromSlug(slug);

  if (!resolved) {
    return {
      title: "地区不存在",
      robots: { index: false, follow: false },
      alternates: { canonical: `${base}${path}` },
    };
  }

  const { province } = resolved;
  const label =
    resolved.kind === "city"
      ? `${resolved.city.name}（${province.name}）`
      : province.name;
  const cityNames = province.cities.map((c) => c.name);

  return {
    title: `${label}企业名录 - ${province.count}家企业联系方式查询`,
    description: `${label}企业名录：收录${province.count}家${province.name}相关企业，覆盖${cityNames.slice(0, 5).join("、")}等${cityNames.length}个下级地区；支持按行业、来源筛选。地区 URL 为拼音 slug，省与同名市以 jilin-sheng / jilin-shi 区分。`,
    keywords: [
      `${label}企业名录`,
      `${label}公司`,
      `${label}企业联系方式`,
      ...cityNames.slice(0, 5).map((n) => `${n}企业`),
    ],
    openGraph: {
      title: `${label}企业名录 - 企数通`,
      description: `收录${province.name}地区企业，${cityNames.length}个下级地区导航。`,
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
      <RegionSeoSupplement slug={slug} />
      <Suspense
        fallback={
          <div className="flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground">
            加载地区页…
          </div>
        }
      >
        <RegionPageClient regionSlug={slug} />
      </Suspense>
    </>
  );
}
