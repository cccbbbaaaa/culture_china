"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { ChevronDown, Globe, Menu, X } from "lucide-react";

import { isEnglishPath, toChinesePath, toEnglishPath } from "@/lib/i18n/routes";
import { cn } from "@/lib/utils";

type NavChild = { name: string; href: string };
type NavItem = { name: string; href: string; children?: NavChild[] };

const zhNavigation: NavItem[] = [
  { name: "首页", href: "/" },
  {
    name: "计划介绍",
    href: "/intro",
    children: [
      { name: "使命背景", href: "/intro/mission" },
      { name: "培养宗旨", href: "/intro/purpose" },
      { name: "师资嘉宾", href: "/intro/faculty" },
      { name: "周老师专栏", href: "/intro/zhou" },
    ],
  },
  {
    name: "学员风采",
    href: "/alumni",
    children: [
      { name: "各期学员", href: "/alumni/profiles" },
      { name: "校友故事/随笔/专栏", href: "/alumni/stories" },
    ],
  },
  {
    name: "课程教学",
    href: "/curriculum",
    children: [
      { name: "新闻场记", href: "/curriculum/news" },
      { name: "课程介绍", href: "/curriculum/overview" },
    ],
  },
  {
    name: "特色活动",
    href: "/activities",
    children: [
      { name: "年度论坛", href: "/activities/forum" },
      { name: "访学交流", href: "/activities/visits" },
      { name: "其他", href: "/activities/others" },
    ],
  },
  { name: "招生信息", href: "/admissions" },
];

const enNavigation: NavItem[] = [
  { name: "Home", href: "/en" },
  {
    name: "About",
    href: "/en/intro",
    children: [
      { name: "Mission & History", href: "/en/intro/mission" },
      { name: "Philosophy & Purpose", href: "/en/intro/purpose" },
      { name: "Our Mentors", href: "/en/intro/faculty" },
      { name: "In Memory of Prof. Zhou", href: "/en/intro/zhou" },
    ],
  },
  { name: "Curriculum", href: "/en/curriculum" },
  {
    name: "Scholars",
    href: "/en/alumni",
    children: [
      { name: "Featured Scholars", href: "/en/alumni" },
      { name: "Cohort Directory", href: "/en/alumni/profiles" },
    ],
  },
  { name: "Selection & Impact", href: "/en/admissions" },
];

const isNavItemActive = (pathname: string | null, href: string) => {
  if (!pathname) return false;
  if (href === "/" || href === "/en") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
};

export const Header = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  useEffect(() => {
    if (!mobileMenuOpen) setMobileSubmenu(null);
  }, [mobileMenuOpen]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const isEn = isEnglishPath(pathname);
  const navigation = isEn ? enNavigation : zhNavigation;
  const homeHref = isEn ? "/en" : "/";
  const switchHref = isEn ? toChinesePath(pathname) : toEnglishPath(pathname);
  const switchLabel = isEn ? "中文" : "EN";
  const switchAriaLabel = isEn ? "切换至中文版" : "Switch to English version";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-stone/80 bg-canvas/85 shadow-[0_1px_12px_-4px_rgba(31,41,55,0.08)] backdrop-blur-md">
      <nav aria-label="Global" className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-24 items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex min-w-0 items-center">
            <Link className="flex items-center gap-3" href={homeHref} prefetch={false}>
              <Image
                alt={isEn ? "Morningside Cultural China Scholars Program" : "晨兴文化中国人才计划"}
                className="shrink-0 object-contain"
                height={58}
                priority
                src="/images/branding/icon.png"
                unoptimized
                width={58}
              />
              {isEn ? (
                <>
                  <div className="hidden sm:block">
                    <p className="font-serif text-lg font-semibold leading-tight text-primary md:text-xl">
                      Morningside Cultural China
                    </p>
                    <p className="mt-0.5 text-[11px] tracking-[0.12em] text-ink/60 uppercase">
                      Scholars Program · Zhejiang University
                    </p>
                  </div>
                  <span className="font-serif text-base font-semibold text-primary sm:hidden">Cultural China</span>
                </>
              ) : (
                <>
                  <div className="hidden sm:block">
                    <p className="font-serif text-lg font-semibold leading-tight text-primary md:text-xl xl:text-2xl">
                      晨兴文化中国人才计划
                    </p>
                  </div>
                  <span className="font-serif text-lg font-semibold text-primary sm:hidden">文化中国</span>
                </>
              )}
            </Link>
          </div>

          {/* Desktop Navigation + Language Switcher */}
          <div className="hidden lg:flex lg:flex-nowrap lg:items-center lg:gap-7">
            {navigation.map((item, index) => {
              const hasChildren = Boolean(item.children?.length);
              const isActive = isNavItemActive(pathname, item.href);

              return (
                <div
                  key={item.name}
                  className={cn("group relative py-2", index === 0 && !hasChildren ? "mr-3.5" : null)}
                >
                  <Link
                    className={cn(
                      "relative inline-flex items-center gap-1 whitespace-nowrap rounded-md font-serif transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-4 focus-visible:ring-offset-canvas",
                      isEn ? "text-base tracking-wide xl:text-[1.0625rem]" : "text-lg xl:text-[1.1875rem]",
                      isActive ? "font-semibold text-primary" : "text-ink/85 hover:text-primary"
                    )}
                    href={item.href}
                    prefetch={false}
                  >
                    {item.name}
                    {hasChildren ? (
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "h-4 w-4 transition duration-200 group-hover:rotate-180 group-hover:text-primary",
                          isActive ? "text-primary/80" : "text-ink/55"
                        )}
                      />
                    ) : null}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-primary via-primary to-accent transition-opacity duration-200",
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                      )}
                    />
                  </Link>
                  {hasChildren ? (
                    <div className="pointer-events-none absolute left-1/2 top-full z-40 w-60 -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
                      <div className="rounded-2xl border border-stone/80 bg-canvas-pure/95 p-3 shadow-xl backdrop-blur-md">
                        {item.children?.map((child) => {
                          const isChildActive = pathname === child.href;
                          return (
                            <Link
                              key={child.name}
                              className={cn(
                                "block rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                                isChildActive
                                  ? "bg-primary/10 text-primary"
                                  : "text-ink/80 hover:bg-canvas hover:text-primary"
                              )}
                              href={child.href}
                              prefetch={false}
                            >
                              {child.name}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}

            <Link
              aria-label={switchAriaLabel}
              className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-canvas-pure px-3.5 py-1.5 text-sm font-medium text-primary shadow-sm transition hover:border-primary hover:bg-primary/5"
              href={switchHref}
              prefetch={false}
            >
              <Globe aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{switchLabel}</span>
            </Link>
          </div>

          {/* Mobile Controls: Quick Lang Toggle + Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              aria-label={switchAriaLabel}
              className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-canvas-pure px-2.5 py-1 text-xs font-medium text-primary shadow-sm transition hover:border-primary hover:bg-primary/5"
              href={switchHref}
              prefetch={false}
              onClick={() => {
                setMobileMenuOpen(false);
                setMobileSubmenu(null);
              }}
            >
              <Globe aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{switchLabel}</span>
            </Link>
            <button
              aria-label={mobileMenuOpen ? (isEn ? "Close menu" : "关闭菜单") : (isEn ? "Open menu" : "打开菜单")}
              className="inline-flex items-center justify-center rounded-lg p-2 text-ink transition hover:bg-stone/30 hover:text-primary"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              type="button"
            >
              {mobileMenuOpen ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "transition-all duration-300 ease-in-out lg:hidden",
            mobileMenuOpen ? "max-h-[90vh] opacity-100" : "max-h-0 overflow-hidden opacity-0"
          )}
        >
          <div className="space-y-2.5 border-t border-stone/80 px-1 pb-5 pt-4">
            {navigation.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = mobileSubmenu === item.name;
              const isActive = isNavItemActive(pathname, item.href);

              return (
                <div
                  key={item.name}
                  className={cn(
                    "rounded-xl border px-3.5 py-2.5 transition",
                    isActive ? "border-primary/30 bg-canvas-pure" : "border-stone/60 bg-canvas-pure/80"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      className={cn("font-serif text-base", isActive ? "font-semibold text-primary" : "text-ink")}
                      href={item.href}
                      prefetch={false}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileSubmenu(null);
                      }}
                    >
                      {item.name}
                    </Link>
                    {hasChildren ? (
                      <button
                        aria-label={`${isOpen ? (isEn ? "Collapse" : "收起") : (isEn ? "Expand" : "展开")} ${item.name}`}
                        className="rounded-full p-1 text-ink/70 transition hover:text-primary"
                        onClick={() => setMobileSubmenu(isOpen ? null : item.name)}
                        type="button"
                      >
                        <ChevronDown className={cn("h-5 w-5 transition-transform", isOpen ? "rotate-180" : "")} />
                      </button>
                    ) : null}
                  </div>
                  {hasChildren ? (
                    <div
                      className={cn(
                        "space-y-1 overflow-hidden text-sm text-ink/80 transition-all",
                        isOpen ? "max-h-96 pt-2" : "max-h-0"
                      )}
                    >
                      {item.children?.map((child) => {
                        const isChildActive = pathname === child.href;
                        return (
                          <Link
                            key={child.name}
                            className={cn(
                              "block rounded-lg px-3 py-2 transition",
                              isChildActive ? "bg-primary/10 font-medium text-primary" : "hover:bg-canvas hover:text-primary"
                            )}
                            href={child.href}
                            prefetch={false}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setMobileSubmenu(null);
                            }}
                          >
                            {child.name}
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
};
