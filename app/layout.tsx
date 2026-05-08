import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Providers } from '@/components/providers'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://qishutong.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: '企数通 - 全国企业名录一站式查询平台',
    template: '%s | 企数通',
  },
  description: '企数通汇集公开渠道企业信息，覆盖学校、医院、电梯、医疗设备等多个行业，提供超过200万家企业的联系方式查询服务。支持按地区、类型快速检索，数据每日更新，助力您的商业决策。',
  keywords: ['企业名录', '企业查询', '联系方式', '商业数据', '学校名录', '医院名录', '电梯企业', '医疗设备', 'B2B数据'],
  authors: [{ name: '企数通' }],
  creator: '企数通',
  publisher: '企数通',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: '企数通',
    title: '企数通 - 全国企业名录一站式查询平台',
    description: '汇集公开渠道企业信息，覆盖学校、医院、电梯、医疗设备等多个行业，支持按地区、类型快速检索。',
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className="bg-background">
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
