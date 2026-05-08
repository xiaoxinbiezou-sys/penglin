import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "企业搜索结果",
  description:
    "在企数通按企业名称搜索全国企业名录，快速查找企业信息与联系方式线索。",
  keywords: [
    "企业搜索",
    "企业名称查询",
    "企业名录搜索",
    "公司查询",
    "按名称查企业",
  ],
  robots: {
    index: false,
    follow: false,
  },
};

function SearchFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground">
      正在加载搜索…
    </div>
  );
}

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense fallback={<SearchFallback />}>{children}</Suspense>;
}
