import type { Metadata } from "next";
import { PlaceholderMarketingPage } from "@/components/placeholder-marketing-page";

export const metadata: Metadata = {
  title: "ICP 备案信息 | 企数通",
  description: "网站 ICP 备案信息（页面建设中）。",
};

export default function IcpPage() {
  return (
    <PlaceholderMarketingPage
      title="ICP 备案信息"
      description="正式备案号与主体信息将在完成备案后在此公示。当前页脚展示为占位文案。"
    />
  );
}
