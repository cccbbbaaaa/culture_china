import type { Metadata } from "next";
import type { ReactNode } from "react";

import { EnLangSync } from "@/components/shared/en-lang-sync";

export const metadata: Metadata = {
  title: {
    default: "Morningside Cultural China Scholars Program | Zhejiang University",
    template: "%s | Morningside Cultural China · ZJU",
  },
  description:
    "Founded in 2008 at Zhejiang University, the Morningside Cultural China Scholars Program cultivates future leaders grounded in Chinese humanistic culture and equipped with a global horizon.",
  alternates: {
    languages: {
      "zh-CN": "/",
      en: "/en",
    },
  },
};

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="en">
      <EnLangSync />
      {children}
    </div>
  );
}
