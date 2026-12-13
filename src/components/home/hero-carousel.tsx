"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { cn } from "@/lib/utils";

export interface HeroSlide {
  /**
   * 图片路径（public 下或媒体代理路径）/ Image path
   */
  src: string;
  /**
   * 图片描述 / Alt text
   */
  alt: string;
  /**
   * 标题 / Title
   */
  title: string;
  /**
   * 可选副标题 / Optional subtitle
   */
  subtitle?: string;
  /**
   * 图片说明 / Caption
   */
  caption?: string;
  /**
   * 点击跳转链接 / Optional href target
   */
  href?: string;
}

export interface HeroCarouselProps {
  slides: HeroSlide[];
  /**
   * 是否全宽铺满（用于首页首屏）/ Full-bleed layout for hero
   */
  isFullBleed?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

/**
 * 首页首屏轮播（纯展示交互，不涉及数据请求）
 * Hero carousel (UI-only interaction, no data fetching)
 */
export const HeroCarousel = ({ slides, isFullBleed = false, locale = "zh", className }: HeroCarouselProps) => {
  const isEn = locale === "en";
  const safeSlides = useMemo(() => (slides.length > 0 ? slides : []), [slides]);
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<number | null>(null);
  const safeIndex = safeSlides.length === 0 ? 0 : Math.min(activeIndex, safeSlides.length - 1);
  const activeSlide = safeSlides[safeIndex];
  const activeHref = activeSlide?.href;

  // 清除并重新设置自动滚动定时器 / Clear and reset auto-scroll timer
  const resetAutoScroll = useCallback(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (safeSlides.length <= 1) return;

    timerRef.current = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeSlides.length);
    }, 6000);
  }, [safeSlides.length]);

  useEffect(() => {
    resetAutoScroll();
    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [resetAutoScroll]);

  if (safeSlides.length === 0) {
    return (
      <div
        className={cn(
          "relative overflow-hidden border border-stone bg-stone/20",
          isFullBleed ? "rounded-none border-x-0" : "rounded-2xl",
          className
        )}
      >
        <div className="flex aspect-[16/10] max-h-[560px] w-full items-center justify-center px-6 text-center sm:aspect-[16/9]">
          <div>
            <p className="text-sm text-ink/70">暂无轮播图片</p>
            <p className="mt-2 text-xs text-ink/60">No hero images configured.</p>
          </div>
        </div>
      </div>
    );
  }

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + safeSlides.length) % safeSlides.length);
    resetAutoScroll();
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % safeSlides.length);
    resetAutoScroll();
  };

  return (
    <section className={cn("relative", className)} aria-label={isEn ? "Homepage hero carousel" : "首页轮播"}>
      <div className={cn("mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8", isFullBleed ? "max-w-none px-0" : null)}>
        <div
          className={cn(
            "overflow-hidden border border-stone bg-canvas-pure shadow-sm",
            isFullBleed ? "rounded-none border-x-0" : "rounded-3xl"
          )}
        >
          {/* 响应式宽屏比例容器 + object-cover 铺满，消除桌面左右白边与移动端顶部大片空白 */}
          <div className="relative aspect-[16/10] max-h-[580px] w-full overflow-hidden bg-stone/20 sm:aspect-[16/9]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.src}
                animate={{ opacity: 1 }}
                className="absolute inset-0"
                exit={{ opacity: 0 }}
                initial={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <Image
                  alt={activeSlide.alt}
                  className="object-cover object-center"
                  fill
                  priority
                  sizes="(min-width: 1536px) 1536px, 100vw"
                  src={activeSlide.src}
                  unoptimized
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/35 via-ink/10 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* 控制按钮 */}
            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-20">
              <div className="mx-auto flex h-full max-w-screen-2xl items-center justify-between px-3 sm:px-6 lg:px-8">
                <button
                  aria-label={isEn ? "Previous slide" : "上一张"}
                  className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-canvas/80 text-ink shadow-sm backdrop-blur transition hover:bg-canvas sm:h-12 sm:w-12"
                  onClick={goPrev}
                  type="button"
                >
                  <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
                <button
                  aria-label={isEn ? "Next slide" : "下一张"}
                  className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-canvas/80 text-ink shadow-sm backdrop-blur transition hover:bg-canvas sm:h-12 sm:w-12"
                  onClick={goNext}
                  type="button"
                >
                  <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
              </div>
            </div>

            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-canvas/80 px-3 py-1.5 shadow-sm backdrop-blur sm:bottom-4 sm:py-2">
              {safeSlides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.src}
                    aria-label={isEn ? `Go to slide ${index + 1}` : `跳到第 ${index + 1} 张`}
                    className={cn(
                      "h-2.5 w-2.5 rounded-full transition-all",
                      isActive ? "bg-primary" : "bg-ink/25 hover:bg-ink/45"
                    )}
                    onClick={() => {
                      setActiveIndex(index);
                      resetAutoScroll();
                    }}
                    type="button"
                  />
                );
              })}
            </div>
          </div>

          {/* 文案区域：上图下文 */}
          <div className="px-6 py-6 sm:px-10 sm:py-9">
            <p className="text-xs font-medium uppercase tracking-widest text-primary/80">
              {isEn ? "Horizon · Empathy · Perspective" : "视域 · 情感 · 观点"}
            </p>
            {activeHref ? (
              <Link
                href={activeHref}
                prefetch={false}
                rel="noreferrer"
                target="_blank"
                className="group mt-3 inline-flex items-center gap-2"
                aria-label={isEn ? "Read more" : "查看原文"}
              >
                <h2 className="text-[clamp(1.5rem,2.8vw,2.75rem)] font-serif font-semibold leading-tight text-ink transition-colors group-hover:text-primary">
                  {activeSlide.title}
                </h2>
                <ExternalLink className="h-5 w-5 shrink-0 text-ink/50 transition-colors group-hover:text-primary" />
              </Link>
            ) : (
              <h2 className="mt-3 text-[clamp(1.5rem,2.8vw,2.75rem)] font-serif font-semibold leading-tight text-ink">
                {activeSlide.title}
              </h2>
            )}
            {activeSlide.subtitle ? (
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-ink/80 sm:text-lg">{activeSlide.subtitle}</p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};
