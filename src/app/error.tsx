"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { RotateCcw } from "lucide-react";

import { PageShell, Panel } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import { isEnglishPath } from "@/lib/i18n/routes";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  const pathname = usePathname();
  const isEn = isEnglishPath(pathname);

  useEffect(() => {
    console.error("Page render error:", error);
  }, [error]);

  return (
    <PageShell className="py-16">
      <Panel className="mx-auto max-w-xl border-primary/15 bg-gradient-to-br from-canvas-pure to-[#fbf7f2] p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/65">
          {isEn ? "Temporary Connection Issue" : "页面加载中断"}
        </p>
        <h1 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
          {isEn ? "We couldn’t load this page just now" : "页面暂时未能加载完成"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
          {isEn
            ? "This is usually caused by a brief network timeout. Please try reloading or return to the homepage."
            : "网络请求可能出现了短暂波动，请点击下方按钮重试，或先返回首页继续浏览。"}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={reset} type="button">
            <RotateCcw aria-hidden="true" className="mr-2 h-4 w-4" />
            {isEn ? "Try Again" : "重新加载"}
          </Button>
          <Button asChild variant="outline">
            <Link href={isEn ? "/en" : "/"}>{isEn ? "Back to Home" : "返回首页"}</Link>
          </Button>
        </div>
      </Panel>
    </PageShell>
  );
}
