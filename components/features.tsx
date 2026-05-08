"use client";

import {
  Shield,
  Zap,
  RefreshCw,
  FileCheck,
  Download,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "合规数据源",
    description: "所有数据均来自公开渠道，符合《个人信息保护法》等相关法规要求",
  },
  {
    icon: Zap,
    title: "高效检索",
    description: "支持多维度筛选，毫秒级响应，快速定位目标企业信息",
  },
  {
    icon: RefreshCw,
    title: "持续更新",
    description: "专业团队每日更新数据，确保信息的准确性和时效性",
  },
  {
    icon: FileCheck,
    title: "信息核验",
    description: "多渠道交叉验证，提高数据准确率，减少无效联系",
  },
  {
    icon: Download,
    title: "批量导出",
    description: "支持Excel批量导出，方便数据整理和后续使用",
  },
  {
    icon: Headphones,
    title: "专属服务",
    description: "企业用户享有专属客服，提供定制化数据服务",
  },
];

export function Features() {
  return (
    <section className="border-b border-border py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-foreground">为什么选择我们</h2>
          <p className="mt-2 text-muted-foreground">
            专业、合规、高效的企业信息服务平台
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/50"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
