"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export interface Faculty {
  name: string;
  title: string;
  img: string;
  url?: string;
}

interface FacultyCarouselProps {
  faculty: Faculty[];
  locale?: "zh" | "en";
}

/**
 * 师资墙自动滚动轮播组件
 * Auto-scrolling faculty carousel component
 */
export const FacultyCarousel = ({ faculty, locale = "zh" }: FacultyCarouselProps) => {
  const isEn = locale === "en";
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || faculty.length <= 1) return;

    let scrollPosition = container.scrollLeft;
    const scrollSpeed = 0.5;

    const animate = () => {
      if (isPausedRef.current) {
        scrollPosition = container.scrollLeft;
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      scrollPosition += scrollSpeed;

      // 当滚动到一半内容时，重置到开始位置（实现无缝循环）
      const halfWidth = container.scrollWidth / 2;
      if (halfWidth > 0 && scrollPosition >= halfWidth) {
        scrollPosition = 0;
      }

      container.scrollLeft = scrollPosition;
      animationRef.current = requestAnimationFrame(animate);
    };

    const pause = () => {
      isPausedRef.current = true;
    };

    const resume = () => {
      scrollPosition = container.scrollLeft;
      isPausedRef.current = false;
    };

    container.addEventListener("mouseenter", pause);
    container.addEventListener("mouseleave", resume);
    container.addEventListener("touchstart", pause, { passive: true });
    container.addEventListener("touchend", resume, { passive: true });

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      container.removeEventListener("mouseenter", pause);
      container.removeEventListener("mouseleave", resume);
      container.removeEventListener("touchstart", pause);
      container.removeEventListener("touchend", resume);
    };
  }, [faculty.length]);

  if (faculty.length === 0) {
    return <div className="mt-6 text-sm text-ink/60">{isEn ? "No faculty information available." : "暂无师资信息"}</div>;
  }

  // 复制内容以实现无缝循环 / Duplicate content for seamless loop
  const duplicatedFaculty = [...faculty, ...faculty];

  return (
    <div className="relative mt-6">
      {/* 左右渐隐遮罩：使用纯白卡片色 canvas-pure (#FFFFFF) 与 Panel 背景无缝融合，避免边缘文字与头像被生硬裁切 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-canvas-pure via-canvas-pure/90 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-canvas-pure via-canvas-pure/90 to-transparent"
      />

      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto px-4 pb-2 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {duplicatedFaculty.map((facultyMember, index) => {
          const content = (
            <>
              <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-stone/30 bg-stone/20 transition-colors group-hover:border-primary/50">
                <Image
                  alt={`${facultyMember.name} / Faculty avatar`}
                  className="object-cover object-top"
                  fill
                  sizes="80px"
                  src={facultyMember.img}
                />
              </div>
              <p className="mt-3 text-base font-medium text-ink transition-colors group-hover:text-primary">
                {facultyMember.name}
              </p>
              <p className="mt-0.5 line-clamp-2 text-sm text-ink/65">{facultyMember.title}</p>
            </>
          );

          if (facultyMember.url) {
            return (
              <Link
                key={`${facultyMember.name}-${index}`}
                className="group block w-[156px] shrink-0 cursor-pointer transition-transform hover:-translate-y-1"
                href={facultyMember.url}
                prefetch={false}
                rel="noreferrer"
                target="_blank"
              >
                {content}
              </Link>
            );
          }

          return (
            <div key={`${facultyMember.name}-${index}`} className="group w-[156px] shrink-0 cursor-default">
              {content}
            </div>
          );
        })}
      </div>

      <p className="mt-2 text-xs text-ink/45 sm:hidden">
        {isEn ? "Swipe horizontally to explore more mentors" : "左右滑动可查看更多导师"}
      </p>
    </div>
  );
};
