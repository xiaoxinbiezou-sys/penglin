"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Building2, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleQuickSearch = (tag: string) => {
    router.push(`/search?q=${encodeURIComponent(tag)}`);
  };

  return (
    <section className="relative overflow-hidden border-b border-border bg-background pt-24 pb-16">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1a2e_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Live indicator */}
        <div className="mb-6 flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            <span className="text-sm text-primary">演示数据 · 非实时</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="mb-4 text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="text-foreground">全国企业名录</span>
          <br />
          <span className="text-primary">一站式查询平台</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-center text-lg leading-relaxed text-muted-foreground">
          汇集公开渠道企业信息，覆盖学校、医院、电梯、医疗设备等多个行业，
          <br className="hidden sm:block" />
          支持按地区、类型快速检索，助力您的商业决策
        </p>

        {/* Search box */}
        <div className="mx-auto max-w-3xl">
          <div className="rounded-xl border border-border bg-card p-2">
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="输入企业名称搜索…"
                  className="h-12 border-0 bg-secondary pl-12 text-base"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <Button type="submit" size="lg" className="h-12 px-8">
                搜索
              </Button>
            </form>
          </div>

          {/* Quick filters */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-muted-foreground">热门搜索：</span>
            {["医疗器械", "电梯维保", "私立学校", "三甲医院", "设备经销商"].map(
              (tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleQuickSearch(tag)}
                  className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {tag}
                </button>
              )
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "收录企业", value: "2,680,000+", icon: Building2 },
            { label: "联系方式", value: "5,120,000+", icon: Phone },
            { label: "覆盖地区", value: "31 省市", icon: MapPin },
            { label: "今日更新", value: "12,580", icon: Search },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-border bg-card p-4 text-center"
            >
              <stat.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
              <div className="text-2xl font-bold text-foreground">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
