"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, X, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { dataSources, categories, type Province } from "@/lib/data";
import { cn } from "@/lib/utils";

interface RegionFilterSidebarProps {
  province: Province;
  selectedCities: string[];
  selectedSources: string[];
  selectedCategories: string[];
  onCityChange: (cities: string[]) => void;
  onSourceChange: (sources: string[]) => void;
  onCategoryChange: (categories: string[]) => void;
  className?: string;
}

export function RegionFilterSidebar({
  province,
  selectedCities,
  selectedSources,
  selectedCategories,
  onCityChange,
  onSourceChange,
  onCategoryChange,
  className,
}: RegionFilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "cities",
    "sources",
    "categories",
  ]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const handleCitySelect = (cityName: string, checked: boolean) => {
    if (checked) {
      onCityChange([...selectedCities, cityName]);
    } else {
      onCityChange(selectedCities.filter((c) => c !== cityName));
    }
  };

  const handleSourceSelect = (sourceId: string, checked: boolean) => {
    if (checked) {
      onSourceChange([...selectedSources, sourceId]);
    } else {
      onSourceChange(selectedSources.filter((s) => s !== sourceId));
    }
  };

  const handleCategorySelect = (categorySlug: string, checked: boolean) => {
    if (checked) {
      onCategoryChange([...selectedCategories, categorySlug]);
    } else {
      onCategoryChange(selectedCategories.filter((c) => c !== categorySlug));
    }
  };

  const clearAll = () => {
    onCityChange([]);
    onSourceChange([]);
    onCategoryChange([]);
  };

  const hasFilters =
    selectedCities.length > 0 ||
    selectedSources.length > 0 ||
    selectedCategories.length > 0;

  const filterContent = (
    <div className="space-y-6">
      {/* 已选筛选条件 */}
      {hasFilters && (
        <div className="rounded-lg border border-border bg-secondary/50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">
              已选条件
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAll}
              className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
            >
              清空
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedCities.map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-2 py-1 text-xs text-primary"
              >
                {city}
                <X
                  className="h-3 w-3 cursor-pointer"
                  onClick={() => handleCitySelect(city, false)}
                />
              </span>
            ))}
            {selectedSources.map((source) => {
              const sourceData = dataSources.find((s) => s.id === source);
              return (
                <span
                  key={source}
                  className="inline-flex items-center gap-1 rounded-full bg-cyan-500/20 px-2 py-1 text-xs text-cyan-400"
                >
                  {sourceData?.name}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => handleSourceSelect(source, false)}
                  />
                </span>
              );
            })}
            {selectedCategories.map((categorySlug) => {
              const categoryData = categories.find(
                (c) => c.slug === categorySlug
              );
              return (
                <span
                  key={categorySlug}
                  className="inline-flex items-center gap-1 rounded-full bg-orange-500/20 px-2 py-1 text-xs text-orange-400"
                >
                  {categoryData?.name}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => handleCategorySelect(categorySlug, false)}
                  />
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* 下级地区筛选 */}
      <div>
        <div
          className="mb-3 flex cursor-pointer items-center justify-between"
          onClick={() => toggleSection("cities")}
        >
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <span className="h-1 w-1 rounded-full bg-primary" />
            下级地区
          </h3>
          {expandedSections.includes("cities") ? (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
        {expandedSections.includes("cities") && (
          <div className="max-h-[200px] space-y-1 overflow-y-auto pr-2">
            {province.cities.map((city) => (
              <label
                key={city.name}
                className="flex cursor-pointer items-center justify-between rounded-md px-2 py-2 transition-colors hover:bg-secondary"
              >
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={selectedCities.includes(city.name)}
                    onCheckedChange={(checked) =>
                      handleCitySelect(city.name, checked as boolean)
                    }
                  />
                  <span className="text-sm text-foreground">{city.name}</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {city.count}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 信息来源筛选 */}
      <div>
        <div
          className="mb-3 flex cursor-pointer items-center justify-between"
          onClick={() => toggleSection("sources")}
        >
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <span className="h-1 w-1 rounded-full bg-primary" />
            信息来源
          </h3>
          {expandedSections.includes("sources") ? (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
        {expandedSections.includes("sources") && (
          <div className="space-y-1">
            {dataSources.map((source) => (
              <label
                key={source.id}
                className="flex cursor-pointer items-center justify-between rounded-md px-2 py-2 transition-colors hover:bg-secondary"
              >
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={selectedSources.includes(source.id)}
                    onCheckedChange={(checked) =>
                      handleSourceSelect(source.id, checked as boolean)
                    }
                  />
                  <span className="text-sm text-foreground">{source.name}</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {source.count}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 行业分类筛选 */}
      <div>
        <div
          className="mb-3 flex cursor-pointer items-center justify-between"
          onClick={() => toggleSection("categories")}
        >
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <span className="h-1 w-1 rounded-full bg-primary" />
            行业分类
          </h3>
          {expandedSections.includes("categories") ? (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
        {expandedSections.includes("categories") && (
          <div className="max-h-[250px] space-y-1 overflow-y-auto pr-2">
            {categories.map((category) => (
              <label
                key={category.slug}
                className="flex cursor-pointer items-center justify-between rounded-md px-2 py-2 transition-colors hover:bg-secondary"
              >
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={selectedCategories.includes(category.slug)}
                    onCheckedChange={(checked) =>
                      handleCategorySelect(category.slug, checked as boolean)
                    }
                  />
                  <category.icon
                    className={cn("h-4 w-4", category.color)}
                  />
                  <span className="text-sm text-foreground">
                    {category.name}
                  </span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {category.entityCount}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* 移动端筛选按钮 */}
      <Button
        variant="outline"
        className="flex items-center gap-2 lg:hidden"
        onClick={() => setMobileOpen(true)}
      >
        <Filter className="h-4 w-4" />
        筛选
        {hasFilters && (
          <span className="rounded-full bg-primary px-1.5 py-0.5 text-xs text-primary-foreground">
            {selectedCities.length +
              selectedSources.length +
              selectedCategories.length}
          </span>
        )}
      </Button>

      {/* 移动端侧边栏 */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 top-0 w-80 overflow-y-auto border-r border-border bg-card p-4">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">筛选</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            {filterContent}
          </div>
        </div>
      )}

      {/* 桌面端侧边栏 */}
      <aside
        className={cn(
          "hidden w-72 shrink-0 rounded-lg border border-border bg-card p-4 lg:block",
          className
        )}
      >
        <h2 className="mb-4 text-lg font-semibold text-foreground">筛选条件</h2>
        {filterContent}
      </aside>
    </>
  );
}
