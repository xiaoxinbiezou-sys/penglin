"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { categories } from "@/lib/data";

export function CategoryGrid() {
  return (
    <section id="categories" className="border-b border-border py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">按类型浏览</h2>
            <p className="mt-2 text-muted-foreground">
              选择行业类型，快速定位目标企业
            </p>
          </div>
          <Link
            href="/category/school"
            className="hidden items-center gap-1 text-sm text-primary hover:underline sm:flex"
          >
            查看全部分类
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="group rounded-lg border border-border bg-card p-5 transition-all hover:border-primary/50 hover:bg-secondary"
            >
              <div className="mb-3 flex items-center justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg bg-secondary group-hover:bg-card ${category.color}`}
                >
                  <category.icon className="h-5 w-5" />
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm text-foreground">
                    {category.entityCount}
                    <span className="ml-1 text-xs text-muted-foreground">家</span>
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">
                    {category.contactCount}
                    <span className="ml-1">条联系方式</span>
                  </div>
                </div>
              </div>
              <h3 className="mb-1 font-semibold text-foreground">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {category.description}
              </p>
            </Link>
          ))}
        </div>

        <Link
          href="/category/school"
          className="mt-6 flex items-center justify-center gap-1 text-sm text-primary hover:underline sm:hidden"
        >
          查看全部分类
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
