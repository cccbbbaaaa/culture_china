import type { Metadata } from "next";
import localFont from "next/font/local";

import "@/app/globals.css";
import { Footer } from "@/components/shared/footer";
import { Header } from "@/components/shared/header";

// 英文衬线体（本地托管变量字体，彻底消除构建期访问 Google Fonts 超时风险）
const playfair = localFont({
  src: "./fonts/playfair-display-latin-variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-playfair",
  display: "swap",
});

// 英文无衬线体（本地托管变量字体）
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
    <html lang="zh-CN" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-canvas font-sans text-ink antialiased">
        <Header />
        <main className="min-h-screen pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
