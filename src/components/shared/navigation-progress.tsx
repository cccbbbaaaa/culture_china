"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { isEnglishPath } from "@/lib/i18n/routes";

/**
 * 全局路由跳转加载进度条 + 延迟浮层提示
 * Global route transition progress bar with delayed subtle loading pill
 */
export const NavigationProgress = () => {
  const pathname = usePathname();
  const isEn = isEnglishPath(pathname);

  const [isNavigating, setIsNavigating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showPill, setShowPill] = useState(false);

  const trickleRef = useRef<number | null>(null);
  const pillTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const navigatingRef = useRef(false);

  const clearTimers = () => {
    if (trickleRef.current) {
      window.clearInterval(trickleRef.current);
      trickleRef.current = null;
    }
    if (pillTimerRef.current) {
      window.clearTimeout(pillTimerRef.current);
      pillTimerRef.current = null;
    }
    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  // 路由切换完成后收尾到 100% 并平滑淡出
  useEffect(() => {
    if (!navigatingRef.current) return;
    navigatingRef.current = false;
    clearTimers();
    setProgress(100);
    setShowPill(false);

    hideTimerRef.current = window.setTimeout(() => {
      setIsNavigating(false);
      setProgress(0);
    }, 220);
  }, [pathname]);

  // 监听站内 <a> 点击，立即触发进度条（< 1ms 响应）
  useEffect(() => {
    const startNavigation = () => {
      clearTimers();
      navigatingRef.current = true;
      setIsNavigating(true);
      setProgress(18);
      setShowPill(false);

      // 渐进推进进度条至 88%，让访客明确感知正在跳转
      trickleRef.current = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= 88) return prev;
          const step = prev < 45 ? 12 : prev < 70 ? 6 : 2;
          return Math.min(88, prev + step);
        });
      }, 160);

      // 超过 180ms 仍未完成时展示轻量「加载中」胶囊（0.15s 秒开页不闪烁浮层）
      pillTimerRef.current = window.setTimeout(() => {
        if (navigatingRef.current) {
          setShowPill(true);
        }
      }, 180);

      // 最长 10 秒自动兜底收起，防止异常场景下长期滞留
      safetyTimerRef.current = window.setTimeout(() => {
        navigatingRef.current = false;
        clearTimers();
        setIsNavigating(false);
        setShowPill(false);
        setProgress(0);
      }, 10000);
    };

    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target instanceof Element ? event.target.closest("a") : null;
      if (!target) return;
      if (target.hasAttribute("download")) return;
      const targetAttr = target.getAttribute("target");
      if (targetAttr && targetAttr !== "_self") return;

      const rawHref = target.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      let nextUrl: URL;
      try {
        nextUrl = new URL(target.href, window.location.href);
      } catch {
        return;
      }

      if (nextUrl.origin !== window.location.origin) return;
      // 同路径仅改 hash 或查询参数时不触发整页跳转进度条
      if (nextUrl.pathname === window.location.pathname) return;

      startNavigation();
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimers();
    };
  }, []);

  if (!isNavigating && progress === 0) {
    return null;
  }

  return (
    <>
      {/* 顶部晨兴红金渐变进度条 */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-primary via-primary-light to-accent shadow-[0_0_10px_rgba(150,46,42,0.55)] transition-[width,opacity] duration-200 ease-out"
          style={{
            width: `${progress}%`,
            opacity: progress === 100 ? 0 : 1,
          }}
        />
      </div>

      {/* 轻量加载提示胶囊（仅在耗时 > 180ms 时优雅显现） */}
      {showPill ? (
        <div
          aria-live="polite"
          className="pointer-events-none fixed left-1/2 top-[106px] z-[95] -translate-x-1/2"
          role="status"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-canvas-pure/95 px-4 py-2 text-xs font-medium tracking-wider text-primary shadow-[0_10px_28px_-12px_rgba(150,46,42,0.38)] backdrop-blur-md">
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
            <span>{isEn ? "Loading page..." : "正在加载页面..."}</span>
          </div>
        </div>
      ) : null}
    </>
  );
};
