"use client";

import { Clock, Database, TrendingUp, RefreshCw } from "lucide-react";

const updates = [
  {
    type: "新增",
    category: "医疗设备",
    region: "广东",
    count: 1256,
    time: "10分钟前",
  },
  {
    type: "更新",
    category: "电梯企业",
    region: "江苏",
    count: 892,
    time: "25分钟前",
  },
  {
    type: "新增",
    category: "学校机构",
    region: "河南",
    count: 567,
    time: "1小时前",
  },
  {
    type: "更新",
    category: "医疗机构",
    region: "北京",
    count: 423,
    time: "1小时前",
  },
  {
    type: "新增",
    category: "制造企业",
    region: "浙江",
    count: 1089,
    time: "2小时前",
  },
  {
    type: "更新",
    category: "科技信息",
    region: "上海",
    count: 756,
    time: "2小时前",
  },
  {
    type: "新增",
    category: "建筑地产",
    region: "四川",
    count: 634,
    time: "3小时前",
  },
  {
    type: "更新",
    category: "物流运输",
    region: "山东",
    count: 445,
    time: "3小时前",
  },
];

const stats = [
  {
    label: "今日新增（演示）",
    value: "12,580",
    change: "示例",
    icon: Database,
  },
  {
    label: "今日更新（演示）",
    value: "45,670",
    change: "示例",
    icon: RefreshCw,
  },
  {
    label: "本周新增（演示）",
    value: "89,450",
    change: "示例",
    icon: TrendingUp,
  },
];

export function RecentUpdates() {
  return (
    <section id="updates" className="border-b border-border py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold text-foreground">数据动态</h2>
            <span className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
              </span>
              演示数据
            </span>
          </div>
          <p className="mt-2 text-muted-foreground">
            以下为界面示例；接入真实数据源后将与后台同步展示。
          </p>
        </div>

        {/* Stats cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <stat.icon className="h-5 w-5 text-primary" />
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  {stat.change}
                </span>
              </div>
              <div className="mt-3 text-3xl font-bold text-foreground">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Update list */}
        <div className="rounded-lg border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h3 className="font-semibold text-foreground">最新更新记录</h3>
          </div>
          <div className="divide-y divide-border">
            {updates.map((update, index) => (
              <div
                key={index}
                className="flex items-center justify-between px-5 py-4 transition-colors hover:bg-secondary"
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      update.type === "新增"
                        ? "bg-primary/10 text-primary"
                        : "bg-blue-500/10 text-blue-400"
                    }`}
                  >
                    {update.type}
                  </span>
                  <div>
                    <span className="font-medium text-foreground">
                      {update.category}
                    </span>
                    <span className="mx-2 text-muted-foreground">·</span>
                    <span className="text-muted-foreground">{update.region}</span>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-mono text-sm text-foreground">
                    +{update.count.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {update.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
