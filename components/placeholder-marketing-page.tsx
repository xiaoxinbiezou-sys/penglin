import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";

type Props = {
  title: string;
  description?: string;
};

/** 页脚链出的占位页：无后端，仅避免 404，提示内容完善中 */
export function PlaceholderMarketingPage({ title, description }: Props) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-16">
        <h1 className="mb-3 text-2xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
          {description ??
            "该页面内容正在完善中。您可先使用首页的企业检索、行业分类与地区浏览功能。"}
        </p>
        <Button asChild variant="outline" size="sm" className="w-fit">
          <Link href="/">返回首页</Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
}
