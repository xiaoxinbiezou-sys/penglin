"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, Grid, List } from "lucide-react";
import Link from "next/link";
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
import { mockEnterprises } from "@/lib/data";
import { paginateSlice, totalPages } from "@/lib/list-pagination";
import { ListPagination } from "@/components/list-pagination";

export default function SearchPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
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

  const cleanedLegacyTypeRef = useRef(false);
  useEffect(() => {
    if (cleanedLegacyTypeRef.current) return;
    if (!searchParams.get("type")) {
      cleanedLegacyTypeRef.current = true;
      return;
    }
    cleanedLegacyTypeRef.current = true;
    const sp = new URLSearchParams(searchParams.toString());
    sp.delete("type");
    const q = sp.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  }, [pathname, router, searchParams]);

  const skipFilterResetRef = useRef(true);
  useEffect(() => {
    if (skipFilterResetRef.current) {
      skipFilterResetRef.current = false;
      return;
    }
    if (!searchParams.get("page")) return;
    const sp = new URLSearchParams(searchParams.toString());
    sp.delete("page");
    const q = sp.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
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

  // 筛选逻辑
  const filteredEnterprises = useMemo(() => {
    return mockEnterprises.filter((enterprise) => {
      // 搜索过滤
      if (query) {
        const searchLower = query.toLowerCase();
        if (!enterprise.name.toLowerCase().includes(searchLower)) {
          return false;
        }
      }

      // 省份过滤
      if (selectedProvinces.length > 0) {
        if (!selectedProvinces.includes(enterprise.province)) {
          return false;
        }
      }

      // 城市过滤（如果选了城市且没选对应省份）
      if (selectedCities.length > 0 && selectedProvinces.length === 0) {
        if (!selectedCities.includes(enterprise.city)) {
          return false;
        }
      }

      // 来源过滤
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
  }, [query, selectedProvinces, selectedCities, selectedSources]);

  // 排序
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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // 搜索已经是实时的，这里可以添加额外逻辑
  };

  const breadcrumbItems = query
    ? [{ label: "搜索结果" }, { label: `"${query}"` }]
    : [{ label: "搜索结果" }];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* 搜索栏 */}
        <div className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            {/* 面包屑导航 */}
            <Breadcrumb items={breadcrumbItems} />

            <div className="flex items-center gap-4">
              <form onSubmit={handleSearch} className="flex flex-1 gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="搜索企业名称…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button type="submit">搜索</Button>
              </form>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex gap-6">
            {/* 筛选侧边栏 */}
            <FilterSidebar
              selectedProvinces={selectedProvinces}
              selectedCities={selectedCities}
              selectedSources={selectedSources}
              onProvinceChange={setSelectedProvinces}
              onCityChange={setSelectedCities}
              onSourceChange={setSelectedSources}
            />

            {/* 结果列表 */}
            <div className="min-w-0 flex-1">
              {/* 工具栏 */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">
                    共找到{" "}
                    <span className="font-semibold text-foreground">
                      {sortedEnterprises.length}
                    </span>{" "}
                    条结果
                  </span>
                  {/* 移动端筛选按钮 */}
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

              {/* 结果网格/列表 */}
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
                    未找到匹配结果
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    请尝试调整搜索条件或筛选条件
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

      {/* SEO 底部内容 */}
      <section className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="prose prose-sm prose-invert max-w-none">
            <h2 className="mb-4 text-lg font-semibold text-foreground">
              关于企业搜索
            </h2>
            <div className="grid gap-6 text-sm text-muted-foreground md:grid-cols-2 lg:grid-cols-3">
              <div>
                <h3 className="mb-2 font-medium text-foreground">
                  按名称搜索
                </h3>
                <p>
                  仅按企业名称匹配（连续子串，不拆词、不同义词）；正式环境可接入全文检索或搜索服务以支持分词与同义词。
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-medium text-foreground">
                  精准筛选
                </h3>
                <p>
                  可按地区、行业、信息来源等条件精准筛选，缩小搜索范围，提高查找效率。
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-medium text-foreground">
                  数据更新
                </h3>
                <p>
                  正式环境接入数据源后，将按策略同步与校验；当前列表为演示数据。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
