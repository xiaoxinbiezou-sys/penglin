"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, Grid, List, Building2 } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Breadcrumb } from "@/components/breadcrumb";
import { FilterSidebar } from "@/components/filter-sidebar";
import { EnterpriseCard } from "@/components/enterprise-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockEnterprises, categories } from "@/lib/data";
import { cn } from "@/lib/utils";
import { paginateSlice, totalPages } from "@/lib/list-pagination";
import { ListPagination } from "@/components/list-pagination";

export default function CategoryPageClient({
  categorySlug,
}: {
  categorySlug: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = categories.find((c) => c.slug === categorySlug);

  const [query, setQuery] = useState("");
  const [selectedProvinces, setSelectedProvinces] = useState<string[]>([]);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("updateTime");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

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
      prevSlugRef.current = categorySlug;
      return;
    }
    if (prevSlugRef.current === categorySlug) return;
    prevSlugRef.current = categorySlug;
    router.replace(pathname, { scroll: false });
  }, [categorySlug, router, pathname]);

  const skipFilterResetRef = useRef(true);
  useEffect(() => {
    if (skipFilterResetRef.current) {
      skipFilterResetRef.current = false;
      return;
    }
    if (!searchParams.get("page")) return;
    router.replace(pathname, { scroll: false });
  }, [
    query,
    sortBy,
    selectedProvinces,
    selectedCities,
    selectedSources,
    router,
    pathname,
    searchParams,
  ]);

  const filteredEnterprises = useMemo(() => {
    return mockEnterprises.filter((enterprise) => {
      if (category && enterprise.category !== category.name) {
        return false;
      }

      if (query) {
        const searchLower = query.toLowerCase();
        if (!enterprise.name.toLowerCase().includes(searchLower)) {
          return false;
        }
      }

      if (selectedProvinces.length > 0) {
        if (!selectedProvinces.includes(enterprise.province)) {
          return false;
        }
      }

      if (selectedCities.length > 0 && selectedProvinces.length === 0) {
        if (!selectedCities.includes(enterprise.city)) {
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

      return true;
    });
  }, [category, query, selectedProvinces, selectedCities, selectedSources]);

  const sortedEnterprises = useMemo(() => {
    const sorted = [...filteredEnterprises];
    if (sortBy === "updateTime") {
      sorted.sort(
        (a, b) =>
          new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime()
      );
    } else if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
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

  if (!category) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-bold text-foreground">
              分类不存在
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

  const CategoryIcon = category.icon;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="border-b border-border bg-gradient-to-r from-card to-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <Breadcrumb
              items={[
                { label: "分类浏览", href: "/#categories" },
                { label: category.name },
              ]}
            />

            <div className="flex items-start gap-4">
              <div
                className={cn(
                  "flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-secondary",
                  category.color
                )}
              >
                <CategoryIcon className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                  {category.name}名录
                </h1>
                <p className="mt-1 text-muted-foreground">
                  {category.description}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">收录企业</span>
                    <span className="font-semibold text-foreground">
                      {category.entityCount}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-muted-foreground">联系方式</span>
                    <span className="font-semibold text-foreground">
                      {category.contactCount}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="relative max-w-xl">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={`在${category.name}中搜索...`}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex gap-6">
            <FilterSidebar
              selectedProvinces={selectedProvinces}
              selectedCities={selectedCities}
              selectedSources={selectedSources}
              onProvinceChange={setSelectedProvinces}
              onCityChange={setSelectedCities}
              onSourceChange={setSelectedSources}
            />

            <div className="min-w-0 flex-1">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">
                    共{" "}
                    <span className="font-semibold text-foreground">
                      {sortedEnterprises.length}
                    </span>{" "}
                    条结果
                  </span>
                  <FilterSidebar
                    selectedProvinces={selectedProvinces}
                    selectedCities={selectedCities}
                    selectedSources={selectedSources}
                    onProvinceChange={setSelectedProvinces}
                    onCityChange={setSelectedCities}
                    onSourceChange={setSelectedSources}
                    className="lg:hidden"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="排序方式" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="updateTime">最近更新</SelectItem>
                      <SelectItem value="name">名称排序</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="hidden items-center gap-1 rounded-lg border border-border p-1 sm:flex">
                    <Button
                      variant={viewMode === "grid" ? "secondary" : "ghost"}
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "secondary" : "ghost"}
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setViewMode("list")}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="mb-4 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-sm transition-colors",
                      cat.slug === category.slug
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                    )}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              {sortedEnterprises.length > 0 ? (
                <div
                  className={
                    viewMode === "grid"
                      ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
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
                  <Search className="mb-4 h-12 w-12 text-muted-foreground" />
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    暂无数据
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    请尝试调整筛选条件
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
              关于{category.name}名录
            </h2>
            <div className="grid gap-6 text-sm text-muted-foreground md:grid-cols-2 lg:grid-cols-3">
              <div>
                <h3 className="mb-2 font-medium text-foreground">
                  行业覆盖全面
                </h3>
                <p>
                  企数通收录了全国{category.entityCount}家{category.name}企业，
                  涵盖{category.description}，为您提供最全面的行业企业名录。
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-medium text-foreground">
                  联系方式丰富
                </h3>
                <p>
                  提供{category.contactCount}条联系方式，
                  包括电话、邮箱、地址等多维度信息，
                  数据来源于工商信息、B2B平台、招投标等公开渠道。
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-medium text-foreground">
                  支持多维筛选
                </h3>
                <p>
                  可按省份、城市、信息来源等条件精准筛选，
                  快速定位目标企业，提高商业拓展效率。
                </p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="mb-3 font-medium text-foreground">
                其他行业名录
              </h3>
              <div className="flex flex-wrap gap-2">
                {categories
                  .filter((c) => c.slug !== category.slug)
                  .slice(0, 8)
                  .map((c) => (
                    <Link
                      key={c.slug}
                      href={`/category/${c.slug}`}
                      className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {c.name}名录
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
