"use client";

import { useState } from "react";
import { Database, Menu, X, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/auth-provider";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isLoggedIn, openLogin, logoutDemo } = useAuth();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Database className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold tracking-tight">
                企数通
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 md:flex">
              <a
                href="#categories"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                数据分类
              </a>
              <a
                href="#regions"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                地区名录
              </a>
              <a
                href="#updates"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                最新更新
              </a>
              <a
                href="#about"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                关于我们
              </a>
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {isLoggedIn ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden md:flex text-muted-foreground"
                  onClick={() => logoutDemo()}
                >
                  退出（演示）
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden md:flex"
                  onClick={() => openLogin()}
                >
                  <User className="mr-2 h-4 w-4" />
                  登录
                </Button>
              )}
              {!isLoggedIn && (
                <Button size="sm" onClick={() => openLogin()}>
                  免费注册
                </Button>
              )}
              <button
                className="p-2 md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="border-t border-border bg-background md:hidden">
            <nav className="flex flex-col px-4 py-4">
              <a
                href="#categories"
                className="py-2 text-sm text-muted-foreground"
              >
                数据分类
              </a>
              <a href="#regions" className="py-2 text-sm text-muted-foreground">
                地区名录
              </a>
              <a href="#updates" className="py-2 text-sm text-muted-foreground">
                最新更新
              </a>
              <a href="#about" className="py-2 text-sm text-muted-foreground">
                关于我们
              </a>
              {!isLoggedIn ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 justify-start"
                  onClick={() => openLogin()}
                >
                  <User className="mr-2 h-4 w-4" />
                  登录 / 注册
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 justify-start"
                  onClick={() => logoutDemo()}
                >
                  退出（演示）
                </Button>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
