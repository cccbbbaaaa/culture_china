"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { ExternalLink } from "lucide-react";

import { Panel } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import type { CachedResourceItem } from "@/lib/cached-queries";
import { getResourceTypeLabel } from "@/lib/resource-types";

interface ResourceFeedClientProps {
  items: CachedResourceItem[];
  basePath: string;
  emptyText: string;
  fallbackSummary: string;
  pageSize?: number;
  layout?: "grid" | "list";
  showTagBadge?: boolean;
  showTypeSubtext?: boolean;
  showActionLink?: boolean;
}

const formatDate = (value: string | null) => {
  if (!value) return "日期待定";
  return new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" }).format(new Date(value));
};

export const ResourceFeedClient = ({
  items,
  basePath,
  emptyText,
  fallbackSummary,
  pageSize = 6,
  layout = "grid",
  showTagBadge = false,
  showTypeSubtext = false,
  showActionLink = false,
}: ResourceFeedClientProps) => {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = Number.parseInt(params.get("page") ?? "1", 10);
    if (Number.isFinite(raw) && raw >= 1) {
      setPage(Math.min(totalPages, raw));
    }
  }, [totalPages]);

  const goToPage = (nextPage: number) => {
    const clamped = Math.min(totalPages, Math.max(1, nextPage));
    setPage(clamped);
    const url = clamped === 1 ? basePath : `${basePath}?page=${clamped}`;
    window.history.replaceState(null, "", url);
  };

  if (items.length === 0) {
    return <Panel className="text-sm text-ink/60">{emptyText}</Panel>;
  }

  const start = (page - 1) * pageSize;
  const visible = items.slice(start, start + pageSize);

  return (
    <>
      <div className={layout === "list" ? "space-y-4" : "grid grid-cols-1 gap-6 md:grid-cols-2"}>
        {visible.map((item) => (
          <Link
            key={`${item.title}-${item.url}`}
            className="group flex h-full flex-col rounded-xl border border-stone bg-canvas-pure p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            href={item.url}
            prefetch={false}
            rel="noreferrer"
            target="_blank"
          >
            {showTagBadge ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-primary">
                  {getResourceTypeLabel(item.type) || "活动"}
                </span>
                <span className="text-xs text-ink/55">{formatDate(item.publishedAt)}</span>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-ink/60">{formatDate(item.publishedAt)}</p>
                  <h3
                    className={
                      layout === "list"
                        ? "mt-2 font-serif text-lg font-semibold text-ink group-hover:text-primary"
                        : "mt-2 font-serif text-base font-semibold text-ink group-hover:text-primary"
                    }
                  >
                    {item.title}
                  </h3>
                  {showTypeSubtext ? (
                    <p className="mt-1.5 text-xs text-ink/55">{getResourceTypeLabel(item.type)}</p>
                  ) : null}
                </div>
                <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-ink/50 transition-colors group-hover:text-primary" />
              </div>
            )}

            {showTagBadge ? (
              <h3 className="mt-3 font-serif text-lg font-semibold text-ink group-hover:text-primary">
                {item.title}
              </h3>
            ) : null}

            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{item.summary || fallbackSummary}</p>

            {showActionLink ? (
              <div className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
                立即查看 <ExternalLink className="h-4 w-4" />
              </div>
            ) : null}
          </Link>
        ))}
      </div>

      {totalPages > 1 ? (
        <div className="mt-8 flex items-center justify-between">
          <Button disabled={page <= 1} onClick={() => goToPage(page - 1)} type="button" variant="outline">
            上一页
          </Button>
          <div className="text-sm text-ink/60">
            第 {page} / {totalPages} 页
          </div>
          <Button disabled={page >= totalPages} onClick={() => goToPage(page + 1)} type="button" variant="outline">
            下一页
          </Button>
        </div>
      ) : null}
    </>
  );
};
