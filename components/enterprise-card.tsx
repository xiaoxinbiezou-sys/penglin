"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Enterprise, Contact, categories } from "@/lib/data";
import { cn } from "@/lib/utils";

interface EnterpriseCardProps {
  enterprise: Enterprise;
}

const sourceColors: Record<string, string> = {
  工商信息: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  B2B平台: "bg-green-500/20 text-green-400 border-green-500/30",
  社交媒体: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  招投标: "bg-orange-500/20 text-orange-400 border-orange-500/30",
};

const contactIcons: Record<Contact["type"], typeof Phone> = {
  phone: Phone,
  email: Mail,
  address: MapPin,
};

function getDisplayContacts(contacts: Contact[]): Contact[] {
  // 优先显示工商信息来源的联系方式
  const businessContact = contacts.find((c) => c.source === "工商信息");
  const otherContacts = contacts.filter((c) => c.source !== "工商信息");

  if (contacts.length === 1) {
    return contacts;
  }

  const result: Contact[] = [];
  if (businessContact) {
    result.push(businessContact);
  }

  // 添加另一个不同来源的联系方式
  const secondContact = otherContacts[0] || contacts.find((c) => c !== businessContact);
  if (secondContact) {
    result.push(secondContact);
  }

  return result;
}

export function EnterpriseCard({ enterprise }: EnterpriseCardProps) {
  const category = categories.find((c) => c.name === enterprise.category);
  const displayContacts = getDisplayContacts(enterprise.contacts);
  const hasMoreContacts = enterprise.totalContacts > displayContacts.length;

  return (
    <Link
      href={`/enterprise/${enterprise.id}`}
      className="group block rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/50 hover:bg-secondary/30"
    >
      {/* 头部：名称和分类 */}
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="mb-1.5 truncate text-base font-semibold text-foreground group-hover:text-primary">
            {enterprise.name}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs",
                category?.color,
                "bg-secondary"
              )}
            >
              {category && <category.icon className="h-3 w-3" />}
              {enterprise.category}
            </span>
            <span className="text-xs text-muted-foreground">
              {enterprise.province} · {enterprise.city}
            </span>
          </div>
        </div>
      </div>

      {/* 联系方式列表 */}
      <div className="mb-3 space-y-2">
        {displayContacts.map((contact, index) => {
          const Icon = contactIcons[contact.type];
          return (
            <div
              key={index}
              className="flex items-center gap-2 text-sm"
            >
              <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="font-mono text-muted-foreground">{contact.value}</span>
              <Lock className="h-3 w-3 text-primary" />
              <span
                className={cn(
                  "ml-auto rounded border px-1.5 py-0.5 text-xs",
                  sourceColors[contact.source]
                )}
              >
                {contact.source}
              </span>
            </div>
          );
        })}
      </div>

      {/* 底部：联系方式总数和操作 */}
      <div className="flex items-center justify-between border-t border-border pt-3">
        <div className="flex items-center gap-3">
          {hasMoreContacts && (
            <span className="text-xs text-primary">
              共 {enterprise.totalContacts} 条联系方式
            </span>
          )}
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            更新于 {enterprise.updateTime}
          </span>
        </div>
        <span className="inline-flex h-8 items-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors group-hover:bg-primary/90">
          查看详情
        </span>
      </div>
    </Link>
  );
}
