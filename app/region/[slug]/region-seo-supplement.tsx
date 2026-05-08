import Link from "next/link";
import { categories } from "@/lib/data";
import {
  getCitySlug,
  getProvinceSlug,
  resolveRegionFromSlug,
} from "@/lib/region-paths";

/** 首屏前可抓取的内链与说明文案，补充地区页 SEO */
export function RegionSeoSupplement({ slug }: { slug: string }) {
  const resolved = resolveRegionFromSlug(slug);
  if (!resolved) return null;

  const { province, parentRegion } = resolved;
  const titleLabel =
    resolved.kind === "city"
      ? `${resolved.city.name}（${province.name}）`
      : province.name;

  const siblingProvinces =
    parentRegion.provinces.filter((p) => p.name !== province.name) ?? [];

  return (
    <section
      className="border-b border-border bg-muted/30"
      aria-labelledby="region-seo-heading"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <h2
          id="region-seo-heading"
          className="text-base font-semibold text-foreground"
        >
          {titleLabel}企业名录导航
        </h2>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">
          企数通按省、市、区县提供企业名录与联系方式检索。地区路径使用拼音
          slug；与省同名的地级市采用「省 jilin-sheng / 市 jilin-shi」区分。
          以下为「{province.name}」下辖地区与热门行业入口，便于检索与收录。
        </p>

        <nav className="mt-4" aria-label={`${province.name}下级地区`}>
          <h3 className="text-sm font-medium text-foreground">
            {province.name}各市、区县
          </h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            <li>
              <Link
                href={`/region/${getProvinceSlug(province.name)}`}
                className="inline-block rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {province.name}全省
              </Link>
            </li>
            {province.cities.map((city) => (
              <li key={city.name}>
                <Link
                  href={`/region/${getCitySlug(province.name, city.name)}`}
                  className="inline-block rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {city.name}企业
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="mt-5" aria-label="按行业浏览">
          <h3 className="text-sm font-medium text-foreground">
            热门行业名录（可结合地区筛选）
          </h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {categories.slice(0, 12).map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/category/${c.slug}`}
                  className="inline-block rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {siblingProvinces.length > 0 && (
          <nav className="mt-5" aria-label={`${parentRegion.name}其他省份`}>
            <h3 className="text-sm font-medium text-foreground">
              {parentRegion.name}其他省份
            </h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {siblingProvinces.map((p) => (
                <li key={p.name}>
                  <Link
                    href={`/region/${getProvinceSlug(p.name)}`}
                    className="inline-block rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {p.name}企业名录
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
