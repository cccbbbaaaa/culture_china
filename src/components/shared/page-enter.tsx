import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface MotionStateLike {
  opacity?: number;
  x?: number;
  y?: number;
}

interface TransitionLike {
  duration?: number;
  ease?: string | number[];
}

export interface PageEnterProps {
  /**
   * 子内容 / Children
   */
  children: ReactNode;
  /**
   * 额外类名 / Extra class names
   */
  className?: string;
  /**
   * 兼容保留：若指定了横向位移 x，则启用水平滑入纯 CSS 动画
   */
  initial?: MotionStateLike;
  /**
   * 兼容保留 / Retained for API compatibility
   */
  animate?: MotionStateLike;
  /**
   * 兼容保留 / Retained for API compatibility
   */
  transition?: TransitionLike;
}

/**
 * 页面进入动画（纯 CSS 实现，零客户端 JS 阻塞，HTML+CSS 到达即刻呈现）
 * Page enter animation (pure CSS, zero hydration delay)
 */
export const PageEnter = ({ children, className, initial }: PageEnterProps) => {
  const animClass = initial && typeof initial.x === "number" && initial.x !== 0 ? "page-enter-slide-x" : "page-enter";
  return <div className={cn(animClass, className)}>{children}</div>;
};
