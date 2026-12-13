import type { Metadata } from "next";
import localFont from "next/font/local";

import "@/app/globals.css";
import { Footer } from "@/components/shared/footer";
import { Header } from "@/components/shared/header";

// 界面无衬线英文字体（本地托管，构建期零外网请求）
const inter = localFont({
  src: "./fonts/inter-latin-variable.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "晨兴文化中国人才计划",
    template: "%s | 晨兴文化中国",
  },
  description: "浙江大学晨兴文化中国学者计划——培养秉承中华文化之精神、具有全球视野的未来社会领袖人才。",
  icons: {
    icon: "/images/branding/icon.svg",
    shortcut: "/images/branding/icon.svg",
    apple: "/images/branding/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body className="bg-canvas font-sans text-ink antialiased">
        <Header />
        <main className="min-h-screen pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
