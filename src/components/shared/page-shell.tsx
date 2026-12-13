import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface PageShellProps {
  /**
   * 内容区域 / Page content
   */
  children: ReactNode;
  /**
   * 额外类名 / Extra class names
   */
  className?: string;
}

/**
 * 页面容器（统一宽度与内边距）
 * Page shell (consistent max width & padding)
 */
export const PageShell = ({ children, className }: PageShellProps) => {
  return (
    <div className={cn("mx-auto w-full max-w-screen-2xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8", className)}>
      {children}
    </div>
  );
};

export interface PageHeaderProps {
  /**
   * 标题 / Title
   */
  title: string;
  /**
   * 副标题 / Subtitle
   */
  subtitle?: string;
  /**
   * 面包屑 / Breadcrumbs
   */
  breadcrumbs?: Array<{ label: string; href: string }>;
}

/**
 * 页面标题区（统一面包屑、衬线标题层级与红金细分割线）
 * Page header (unified breadcrumbs, serif hierarchy & red-gold divider)
 */
export const PageHeader = ({ title, subtitle, breadcrumbs }: PageHeaderProps) => {
  return (
    <header className="mb-8 sm:mb-10">
      {breadcrumbs && breadcrumbs.length > 0 ? (
        <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-2 text-sm text-ink/60">
          {breadcrumbs.map((item, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <span key={item.href} className="flex items-center gap-2">
                {!isLast ? (
                  <Link className="transition-colors hover:text-primary" href={item.href}>
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-medium text-ink/85">{item.label}</span>
                )}
                {!isLast ? <span className="text-ink/35">/</span> : null}
              </span>
            );
          })}
        </nav>
      ) : null}

      <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-3 max-w-3xl text-base leading-relaxed tracking-wide text-ink/75 sm:text-lg">{subtitle}</p>
      ) : null}

      {/* 新中式红金细分割线，延续首页品牌质感 */}
      <div aria-hidden="true" className="mt-6 flex items-center gap-2">
        <span className="h-0.5 w-12 rounded-full bg-primary" />
        <span className="h-0.5 w-4 rounded-full bg-accent/80" />
        <span className="h-px flex-1 bg-gradient-to-r from-stone via-stone/60 to-transparent" />
      </div>
    </header>
  );
};

export interface SectionProps {
  /**
   * 标题 / Heading
   */
  title: string;
  /**
   * 描述 / Description
   */
  description?: string;
  children: ReactNode;
  className?: string;
}

/**
 * 页面分区（新中式左红书签线 + 思源宋体标题）
 * Page section (accent bar + serif heading)
 */
export const Section = ({ title, description, children, className }: SectionProps) => {
  return (
    <section className={cn("py-6 sm:py-8", className)}>
      <div className="mb-6">
        <h2 className="border-l-[3px] border-primary pl-3.5 font-serif text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-[1.75rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-2.5 max-w-3xl pl-4 text-sm leading-relaxed tracking-wide text-ink/70 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
};

export interface PanelProps {
  /**
   * 内容 / Content
   */
  children: ReactNode;
  className?: string;
}

/**
 * 轻量卡片容器（纯白纸面微浮于宣纸暖底之上）
 * Lightweight panel (pure white paper surface floating over warm rice-paper canvas)
 */
export const Panel = ({ children, className }: PanelProps) => {
  return (
    <div
      className={cn(
        "rounded-2xl border border-stone/80 bg-canvas-pure p-6 shadow-[0_1px_2px_rgba(31,41,55,0.04),0_8px_24px_-16px_rgba(31,41,55,0.08)] transition duration-300 sm:p-7 lg:p-8",
        className
      )}
    >
      {children}
    </div>
  );
};
