"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, X, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { regions, dataSources } from "@/lib/data";
import { cn } from "@/lib/utils";

interface FilterSidebarProps {
  selectedProvinces: string[];
  selectedCities: string[];
  selectedSources: string[];
  onProvinceChange: (provinces: string[]) => void;
  onCityChange: (cities: string[]) => void;
  onSourceChange: (sources: string[]) => void;
  className?: string;
}

export function FilterSidebar({
  selectedProvinces,
  selectedCities,
  selectedSources,
  onProvinceChange,
  onCityChange,
  onSourceChange,
  className,
}: FilterSidebarProps) {
  const [expandedProvinces, setExpandedProvinces] = useState<string[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleProvince = (provinceName: string) => {
    setExpandedProvinces((prev) =>
      prev.includes(provinceName)
        ? prev.filter((p) => p !== provinceName)
        : [...prev, provinceName]
    );
  };

  const handleProvinceSelect = (provinceName: string, checked: boolean) => {
    if (checked) {
      onProvinceChange([...selectedProvinces, provinceName]);
    } else {
      onProvinceChange(selectedProvinces.filter((p) => p !== provinceName));
      // 同时移除该省份下的所有城市
      const province = regions
        .flatMap((r) => r.provinces)
        .find((p) => p.name === provinceName);
      if (province) {
        const citiesInProvince = province.cities.map((c) => c.name);
        onCityChange(
          selectedCities.filter((c) => !citiesInProvince.includes(c))
        );
      }
    }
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

  const clearAll = () => {
    onProvinceChange([]);
    onCityChange([]);
    onSourceChange([]);
  };

  const hasFilters =
    selectedProvinces.length > 0 ||
    selectedCities.length > 0 ||
    selectedSources.length > 0;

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
            {selectedProvinces.map((province) => (
              <span
                key={province}
                className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-2 py-1 text-xs text-primary"
              >
                {province}
                <X
                  className="h-3 w-3 cursor-pointer"
                  onClick={() => handleProvinceSelect(province, false)}
                />
              </span>
            ))}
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
          </div>
        </div>
      )}

      {/* 信息来源筛选 */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="h-1 w-1 rounded-full bg-primary" />
          信息来源
        </h3>
        <div className="space-y-2">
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
      </div>

      {/* 地区筛选 */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="h-1 w-1 rounded-full bg-primary" />
          地区
        </h3>
        <div className="max-h-[400px] space-y-1 overflow-y-auto pr-2">
          {regions.map((region) => (
            <div key={region.name}>
              <div className="mb-1 text-xs font-medium text-muted-foreground">
                {region.name}
              </div>
              {region.provinces.map((province) => {
                const isExpanded = expandedProvinces.includes(province.name);
                const isSelected = selectedProvinces.includes(province.name);
                const selectedCitiesInProvince = province.cities.filter((c) =>
                  selectedCities.includes(c.name)
                );

                return (
                  <div key={province.name} className="mb-1">
                    <div
                      className="flex cursor-pointer items-center justify-between rounded-md px-2 py-1.5 transition-colors hover:bg-secondary"
                      onClick={() => toggleProvince(province.name)}
                    >
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={isSelected}
                          onClick={(e) => e.stopPropagation()}
                          onCheckedChange={(checked) =>
                            handleProvinceSelect(
                              province.name,
                              checked as boolean
                            )
                          }
                        />
                        <span className="text-sm text-foreground">
                          {province.name}
                        </span>
                        {selectedCitiesInProvince.length > 0 && !isSelected && (
                          <span className="rounded-full bg-primary/20 px-1.5 py-0.5 text-xs text-primary">
                            {selectedCitiesInProvince.length}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">
                          {province.count}
                        </span>
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>

                    {/* 城市列表 */}
                    {isExpanded && (
                      <div className="ml-6 mt-1 space-y-1 border-l border-border pl-3">
                        {province.cities.map((city) => (
                          <label
                            key={city.name}
                            className="flex cursor-pointer items-center justify-between rounded-md px-2 py-1 transition-colors hover:bg-secondary"
                          >
                            <div className="flex items-center gap-2">
                              <Checkbox
                                checked={selectedCities.includes(city.name)}
                                onCheckedChange={(checked) =>
                                  handleCitySelect(city.name, checked as boolean)
                                }
                                disabled={isSelected}
                              />
                              <span
                                className={cn(
                                  "text-sm",
                                  isSelected
                                    ? "text-muted-foreground"
                                    : "text-foreground"
                                )}
                              >
                                {city.name}
                              </span>
                            </div>
                            <span className="font-mono text-xs text-muted-foreground">
                              {city.count}
                            </span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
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
            {selectedProvinces.length +
              selectedCities.length +
              selectedSources.length}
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
