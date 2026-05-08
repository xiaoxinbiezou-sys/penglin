import Link from "next/link";
import { categories, regions } from "@/lib/data";
import { getProvinceSlug } from "@/lib/region-paths";

/** 分类页首屏可抓取的内链与说明 */
export function CategorySeoSupplement({
  categorySlug,
}: {
  categorySlug: string;
}) {
  const category = categories.find((c) => c.slug === categorySlug);
  if (!category) return null;

  const sampleProvinces = regions.flatMap((r) => r.provinces).slice(0, 16);

  return (
    <section
      className="border-b border-border bg-muted/30"
      aria-labelledby="category-seo-heading"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <h2
          id="category-seo-heading"
          className="text-base font-semibold text-foreground"
        >
          {category.name}名录 — 站内导航
        </h2>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">
          企数通按行业整理企业名录与公开联系方式线索，支持按省市区筛选。以下为其他行业入口与部分省份地区页，便于检索与收录。
        </p>

        <nav className="mt-4" aria-label="其他行业名录">
          <h3 className="text-sm font-medium text-foreground">其他行业</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {categories
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/category/${c.slug}`}
                    className="inline-block rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {c.name}名录
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <nav className="mt-5" aria-label="按省份浏览企业">
          <h3 className="text-sm font-medium text-foreground">部分省份企业名录</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {sampleProvinces.map((p) => (
              <li key={p.name}>
                <Link
                  href={`/region/${getProvinceSlug(p.name)}`}
                  className="inline-block rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {p.name}企业
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
