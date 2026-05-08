import type { Metadata } from "next";
import { mockEnterprises, categories } from "@/lib/data";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const enterprise = mockEnterprises.find((e) => e.id === id);

  if (!enterprise) {
    return {
      title: "企业不存在",
    };
  }

  const category = categories.find((c) => c.name === enterprise.category);

  return {
    title: `${enterprise.name} - ${enterprise.category}联系方式查询`,
    description: `${enterprise.name}是${enterprise.province}${enterprise.city}的${enterprise.category}企业。${enterprise.description || ""} 提供${enterprise.totalContacts}条联系方式，包括电话、邮箱、地址等信息。`,
    keywords: [
      enterprise.name,
      `${enterprise.name}电话`,
      `${enterprise.name}联系方式`,
      `${enterprise.name}地址`,
      `${enterprise.province}${enterprise.category}`,
      enterprise.category,
    ],
    openGraph: {
      title: `${enterprise.name} - 企数通`,
      description: `${enterprise.province}${enterprise.city}${enterprise.category}企业，提供${enterprise.totalContacts}条联系方式查询。`,
    },
  };
}

export default function EnterpriseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
