"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { regions } from "@/lib/data";
import { getProvinceSlug } from "@/lib/region-paths";

/** 与地区详情页、筛选侧栏同源：数据来自 lib/data.ts */
export function RegionList() {
  return (
    <section id="regions" className="border-b border-border py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-foreground">按地区浏览</h2>
          <p className="mt-2 text-muted-foreground">
            覆盖全国31个省市自治区，数据持续更新
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {regions.map((region) => (
            <div
              key={region.name}
              className="rounded-lg border border-border bg-card p-5"
            >
              <div className="mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">
                  {region.name}地区
                </h3>
              </div>
              <div className="space-y-2">
                {region.provinces.map((province) => (
                  <Link
                    key={province.name}
                    href={`/region/${getProvinceSlug(province.name)}`}
                    className="flex items-center justify-between rounded-md px-3 py-2 transition-colors hover:bg-secondary"
                  >
                    <span className="text-foreground">{province.name}</span>
                    <span className="font-mono text-sm text-muted-foreground">
                      {province.count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
