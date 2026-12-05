import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '江服大数据学院备赛平台',
  description: '江西服装学院大数据学院学科竞赛日历、官网报名指引、组队建议与往届学长经验库。',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
