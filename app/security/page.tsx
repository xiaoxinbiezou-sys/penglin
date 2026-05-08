import type { Metadata } from "next";
import { PlaceholderMarketingPage } from "@/components/placeholder-marketing-page";

export const metadata: Metadata = {
  title: "公安备案信息 | 企数通",
  description: "公安联网备案信息（页面建设中）。",
};

export default function SecurityPage() {
  return (
    <PlaceholderMarketingPage
      title="公安联网备案"
      description="正式备案号将在完成备案后在此公示。当前页脚展示为占位文案。"
    />
  );
}
