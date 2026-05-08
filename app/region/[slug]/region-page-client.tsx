"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  MapPin,
  Building2,
  LayoutGrid,
  List,
  ArrowUpDown,
  ChevronDown,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Breadcrumb } from "@/components/breadcrumb";
import { RegionFilterSidebar } from "@/components/region-filter-sidebar";
import { EnterpriseCard } from "@/components/enterprise-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockEnterprises, categories } from "@/lib/data";
import { paginateSlice, totalPages } from "@/lib/list-pagination";
import { ListPagination } from "@/components/list-pagination";
import {
  getCitySlug,
  getProvinceSlug,
  resolveRegionFromSlug,
} from "@/lib/region-paths";

type SortOption = "relevance" | "updateTime" | "contacts";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "relevance", label: "相关度" },
  { value: "updateTime", label: "更新时间" },
  { value: "contacts", label: "联系方式数量" },
];

export default function RegionPageClient({
  regionSlug,
}: {
  regionSlug: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const resolved = useMemo(
    () => resolveRegionFromSlug(regionSlug),
    [regionSlug]
  );

  const province = resolved
    ? resolved.kind === "province"
      ? resolved.province
      : resolved.province
    : null;
  const activeCity = resolved?.kind === "city" ? resolved.city : null;
  const parentRegion = resolved?.parentRegion ?? null;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    []
  );
  const [sortBy, setSortBy] = useState<SortOption>("relevance");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");

  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const pushPage = useCallback(
    (next: number) => {
      const sp = new URLSearchParams(searchParams.toString());
      if (next <= 1) sp.delete("page");
      else sp.set("page", String(next));
      const q = sp.toString();
      router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const prevSlugRef = useRef<string | null>(null);
  useEffect(() => {
    if (prevSlugRef.current === null) {
      prevSlugRef.current = regionSlug;
      return;
    }
    if (prevSlugRef.current === regionSlug) return;
    prevSlugRef.current = regionSlug;
    router.replace(pathname, { scroll: false });
  }, [regionSlug, router, pathname]);

  const skipFilterResetRef = useRef(true);
  useEffect(() => {
    if (skipFilterResetRef.current) {
      skipFilterResetRef.current = false;
      return;
    }
    if (!searchParams.get("page")) return;
    router.replace(pathname, { scroll: false });
  }, [
    searchQuery,
    sortBy,
    selectedCities,
    selectedSources,
    selectedCategories,
    router,
    pathname,
    searchParams,
  ]);

  const filteredEnterprises = useMemo(() => {
    if (!province) return [];

    return mockEnterprises.filter((enterprise) => {
      if (enterprise.province !== province.name) {
        return false;
      }

      if (activeCity && enterprise.city !== activeCity.name) {
        return false;
      }

      if (selectedCities.length > 0) {
        if (!selectedCities.includes(enterprise.city)) {
          return false;
        }
      }

      if (searchQuery) {
        const searchLower = searchQuery.toLowerCase();
        if (!enterprise.name.toLowerCase().includes(searchLower)) {
          return false;
        }
      }

      if (selectedSources.length > 0) {
        const sourceMap: Record<string, string> = {
          business: "工商信息",
          b2b: "B2B平台",
          social: "社交媒体",
          bidding: "招投标",
        };
        const selectedSourceNames = selectedSources.map((s) => sourceMap[s]);
        const enterpriseSources = enterprise.contacts.map((c) => c.source);
        if (!selectedSourceNames.some((s) => enterpriseSources.includes(s))) {
          return false;
        }
      }

      if (selectedCategories.length > 0) {
        const categoryMap: Record<string, string> = {};
        categories.forEach((c) => {
          categoryMap[c.slug] = c.name;
        });
        const selectedCategoryNames = selectedCategories.map(
          (s) => categoryMap[s]
        );
        if (!selectedCategoryNames.includes(enterprise.category)) {
          return false;
        }
      }

      return true;
    });
  }, [
    province,
    activeCity,
    searchQuery,
    selectedCities,
    selectedSources,
    selectedCategories,
  ]);

  const sortedEnterprises = useMemo(() => {
    const sorted = [...filteredEnterprises];
    switch (sortBy) {
      case "updateTime":
        sorted.sort(
          (a, b) =>
            new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime()
        );
        break;
      case "contacts":
        sorted.sort((a, b) => b.totalContacts - a.totalContacts);
        break;
      default:
        break;
    }
    return sorted;
  }, [filteredEnterprises, sortBy]);

  const pageCount = useMemo(
    () => totalPages(sortedEnterprises.length),
    [sortedEnterprises.length]
  );

  const pagedEnterprises = useMemo(
    () => paginateSlice(sortedEnterprises, page),
    [sortedEnterprises, page]
  );

  if (!resolved || !province) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-bold text-foreground">
              未找到该地区
            </h1>
            <Link href="/" className="text-primary hover:underline">
              返回首页
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const siblingProvinces =
    parentRegion?.provinces.filter((p) => p.name !== province.name) || [];

  const heading = activeCity
    ? `${activeCity.name}企业名录`
    : `${province.name}企业名录`;
  const subline = activeCity
    ? `${province.name} · ${activeCity.name}各行业企业工商与联系方式`
    : `${province.name}地区各行业企业信息，包含工商登记、联系方式等详细数据`;

  const breadcrumbItems = [
    { label: "地区浏览", href: "/#regions" },
    ...(parentRegion ? [{ label: parentRegion.name }] : []),
    ...(activeCity
      ? [
          {
            label: province.name,
            href: `/region/${getProvinceSlug(province.name)}`,
          },
          { label: activeCity.name },
        ]
      : [{ label: province.name }]),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-6">
            <Breadcrumb items={breadcrumbItems} />

            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                    {heading}
                  </h1>
                </div>
                <p className="text-muted-foreground">{subline}</p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">收录企业</span>
                    <span className="font-semibold text-foreground">
                      {activeCity ? activeCity.count : province.count}
                    </span>
                  </div>
                  {!activeCity && (
                    <div className="flex items-center gap-1.5">
                      <span className="text-muted-foreground">下级地区</span>
                      <span className="font-semibold text-foreground">
                        {province.cities.length} 个
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="w-full md:w-80">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder={
                      activeCity
                        ? `在${activeCity.name}内搜索...`
                        : `在${province.name}内搜索...`
                    }
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            {siblingProvinces.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {parentRegion?.name}其他地区：
                </span>
                {siblingProvinces.slice(0, 6).map((p) => (
                  <Link
                    key={p.name}
                    href={`/region/${getProvinceSlug(p.name)}`}
                    className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {p.name}
                  </Link>
                ))}
                {siblingProvinces.length > 6 && (
                  <span className="text-sm text-muted-foreground">
                    等 {siblingProvinces.length} 个地区
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex gap-6">
            <RegionFilterSidebar
              province={province}
              selectedCities={selectedCities}
              selectedSources={selectedSources}
              selectedCategories={selectedCategories}
              onCityChange={setSelectedCities}
              onSourceChange={setSelectedSources}
              onCategoryChange={setSelectedCategories}
            />

            <div className="flex-1">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">
                    共找到{" "}
                    <span className="font-semibold text-foreground">
                      {sortedEnterprises.length}
                    </span>{" "}
                    家企业
                  </span>
                  <div className="hidden h-4 w-px bg-border md:block" />
                  <RegionFilterSidebar
                    province={province}
                    selectedCities={selectedCities}
                    selectedSources={selectedSources}
                    selectedCategories={selectedCategories}
                    onCityChange={setSelectedCities}
                    onSourceChange={setSelectedSources}
                    onCategoryChange={setSelectedCategories}
                    className="lg:hidden"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="gap-2">
                        <ArrowUpDown className="h-4 w-4" />
                        {sortOptions.find((o) => o.value === sortBy)?.label}
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {sortOptions.map((option) => (
                        <DropdownMenuItem
                          key={option.value}
                          onClick={() => setSortBy(option.value)}
                        >
                          {option.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <div className="flex rounded-md border border-border">
                    <Button
                      variant={viewMode === "grid" ? "secondary" : "ghost"}
                      size="sm"
                      className="rounded-r-none"
                      onClick={() => setViewMode("grid")}
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "secondary" : "ghost"}
                      size="sm"
                      className="rounded-l-none"
                      onClick={() => setViewMode("list")}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {sortedEnterprises.length > 0 ? (
                <div
                  className={
                    viewMode === "grid"
                      ? "grid gap-4 md:grid-cols-2"
                      : "space-y-4"
                  }
                >
                  {pagedEnterprises.map((enterprise) => (
                    <EnterpriseCard
                      key={enterprise.id}
                      enterprise={enterprise}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-card py-16">
                  <MapPin className="mb-4 h-12 w-12 text-muted-foreground" />
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    暂无匹配结果
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    请尝试调整筛选条件或搜索关键词
                  </p>
                </div>
              )}

              <ListPagination
                page={page}
                totalPages={pageCount}
                onPageChange={pushPage}
              />
            </div>
          </div>
        </div>
      </main>

      <section className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="prose prose-sm prose-invert max-w-none">
            <h2 className="mb-4 text-lg font-semibold text-foreground">
              关于{activeCity ? `${activeCity.name}（${province.name}）` : province.name}企业名录
            </h2>
            <div className="grid gap-6 text-sm text-muted-foreground md:grid-cols-2 lg:grid-cols-3">
              <div>
                <h3 className="mb-2 font-medium text-foreground">
                  地区覆盖全面
                </h3>
                <p>
                  企数通收录了{province.name}地区{province.count}家企业，
                  覆盖{province.cities
                    .slice(0, 5)
                    .map((c) => c.name)
                    .join("、")}
                  等{province.cities.length}
                  个下级地区，为您提供最全面的地区企业名录。
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-medium text-foreground">
                  行业分类齐全
                </h3>
                <p>
                  涵盖学校机构、医疗机构、电梯企业、医疗设备、制造企业、建筑地产等12大行业，
                  满足您的各类商业拓展需求。
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-medium text-foreground">
                  多渠道数据来源
                </h3>
                <p>
                  数据来源于工商信息、B2B平台、社交媒体、招投标等公开渠道，
                  信息准确可靠，每日更新。
                </p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="mb-3 font-medium text-foreground">
                {province.name}各地区企业
              </h3>
              <div className="flex flex-wrap gap-2">
                {province.cities.slice(0, 12).map((city) => (
                  <Link
                    key={city.name}
                    href={`/region/${getCitySlug(province.name, city.name)}`}
                    className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {city.name}企业
                  </Link>
                ))}
                {province.cities.length > 12 && (
                  <span className="px-2 py-1 text-sm text-muted-foreground">
                    等{province.cities.length}个地区
                  </span>
                )}
              </div>
            </div>

            {siblingProvinces.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 font-medium text-foreground">
                  {parentRegion?.name}其他地区
                </h3>
                <div className="flex flex-wrap gap-2">
                  {siblingProvinces.map((p) => (
                    <Link
                      key={p.name}
                      href={`/region/${getProvinceSlug(p.name)}`}
                      className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {p.name}企业名录
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
