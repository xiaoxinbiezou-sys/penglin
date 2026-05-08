"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface MembershipDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** 演示：点击支付方式后视为已开通会员 */
  onDemoPaid: () => void;
}

const plans = [
  { name: "月度会员", price: "¥19.9", unit: "/月", highlight: false },
  { name: "季度会员", price: "¥49.9", unit: "/3个月", highlight: true },
  { name: "年度会员", price: "¥199.9", unit: "/年", highlight: false },
] as const;

export function MembershipDialog({
  open,
  onOpenChange,
  onDemoPaid,
}: MembershipDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90vh] max-w-2xl flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl">
        <div className="border-b border-border bg-primary/10 px-6 py-5">
          <DialogHeader>
            <DialogTitle className="text-left text-xl sm:text-2xl">
              今日免费查看额度已用完
            </DialogTitle>
            <p className="pt-2 text-left text-sm leading-relaxed text-muted-foreground">
              注册会员每日可免费完整查看{" "}
              <span className="font-medium text-foreground">1</span>{" "}
              家企业联系方式；您今日已使用过该权益。立即加入会员，解锁更多企业完整信息与导出能力。
            </p>
            <p className="pt-1 text-xs text-muted-foreground">
              以下为演示收银台，未真实扣款；接入支付后替换为正式流程。
            </p>
          </DialogHeader>
        </div>

        <div className="space-y-4 overflow-y-auto px-6 py-5">
          <p className="text-sm font-medium text-foreground">选择会员档位</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`rounded-xl border p-4 text-center ${
                  p.highlight
                    ? "border-primary bg-primary/10 shadow-sm"
                    : "border-border bg-card"
                }`}
              >
                <div className="text-xs text-muted-foreground">{p.name}</div>
                <div className="mt-2 text-2xl font-bold text-foreground">
                  {p.price}
                </div>
                <div className="text-xs text-muted-foreground">{p.unit}</div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-dashed border-border bg-muted/30 p-4">
            <p className="mb-3 text-sm font-medium text-foreground">支付方式</p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                className="flex-1 gap-2"
                onClick={() => {
                  onDemoPaid();
                  onOpenChange(false);
                }}
              >
                <span className="text-lg leading-none">微</span>
                微信支付（演示）
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1 gap-2"
                onClick={() => {
                  onDemoPaid();
                  onOpenChange(false);
                }}
              >
                <span className="text-lg leading-none">支</span>
                支付宝支付（演示）
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
