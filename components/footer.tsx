"use client";

import { Database } from "lucide-react";

export function Footer() {
  return (
    <footer id="about" className="border-t border-border bg-card py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Database className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold">企数通</span>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              专业的企业名录查询平台，汇集公开渠道企业信息，助力商业决策。
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-4 font-semibold text-foreground">快速导航</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#categories" className="hover:text-primary">
                  数据分类
                </a>
              </li>
              <li>
                <a href="#regions" className="hover:text-primary">
                  地区名录
                </a>
              </li>
              <li>
                <a href="#updates" className="hover:text-primary">
                  最新更新
                </a>
              </li>
              <li>
                <a href="/pricing" className="hover:text-primary">
                  价格方案
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 font-semibold text-foreground">帮助支持</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/help" className="hover:text-primary">
                  帮助中心
                </a>
              </li>
              <li>
                <a href="/faq" className="hover:text-primary">
                  常见问题
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-primary">
                  联系我们
                </a>
              </li>
              <li>
                <a href="/feedback" className="hover:text-primary">
                  意见反馈
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 font-semibold text-foreground">法律信息</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/terms" className="hover:text-primary">
                  服务条款
                </a>
              </li>
              <li>
                <a href="/privacy" className="hover:text-primary">
                  隐私政策
                </a>
              </li>
              <li>
                <a href="/compliance" className="hover:text-primary">
                  合规声明
                </a>
              </li>
              <li>
                <a href="/license" className="hover:text-primary">
                  数据授权
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
            <div className="text-center sm:text-left">
              <p>© 2026 企数通 版权所有</p>
              <p className="mt-1">
                <a href="/icp" className="hover:text-primary">
                  京ICP备XXXXXXXX号-X
                </a>
                <span className="mx-2">|</span>
                <a href="/security" className="hover:text-primary">
                  京公网安备XXXXXXXXXXX号
                </a>
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs">
                本站数据来源于公开渠道，仅供参考使用
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
