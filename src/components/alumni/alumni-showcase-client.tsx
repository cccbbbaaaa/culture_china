"use client";

import Link from "next/link";
import { useState } from "react";

import { RefreshCw } from "lucide-react";

import { AlumniCardList } from "@/components/alumni/alumni-card-list";
import { Panel } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import type { CachedAlumniPhotoCard } from "@/lib/cached-queries";

interface AlumniShowcaseClientProps {
  pool: CachedAlumniPhotoCard[];
  initialIds: number[];
  locale?: "zh" | "en";
  directoryHref: string;
  pageSize?: number;
}

const pickNextBatch = (
  pool: CachedAlumniPhotoCard[],
  currentIds: number[],
  pageSize: number
): CachedAlumniPhotoCard[] => {
  if (pool.length <= pageSize) return pool;

  const currentSet = new Set(currentIds);
  const unseen = pool.filter((item) => !currentSet.has(item.id));
  const source = unseen.length >= pageSize ? [...unseen] : [...pool];

  for (let i = source.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [source[i], source[j]] = [source[j], source[i]];
  }

  return source.slice(0, pageSize);
};

export const AlumniShowcaseClient = ({
  pool,
  initialIds,
  locale = "zh",
  directoryHref,
  pageSize = 6,
}: AlumniShowcaseClientProps) => {
  const isEn = locale === "en";

  const [displayed, setDisplayed] = useState<CachedAlumniPhotoCard[]>(() => {
    const map = new Map(pool.map((item) => [item.id, item]));
    const resolved = initialIds
      .map((id) => map.get(id))
      .filter((item): item is CachedAlumniPhotoCard => Boolean(item));
    return resolved.length > 0 ? resolved : pool.slice(0, pageSize);
  });

  const handleShuffle = () => {
    const next = pickNextBatch(
      pool,
      displayed.map((item) => item.id),
      pageSize
    );
    setDisplayed(next);
  };

  if (displayed.length === 0) {
    return (
      <Panel className="text-sm text-ink/60">
        {isEn ? "Scholar profiles are being updated." : "学员风采资料整理中，敬请期待。"}
      </Panel>
    );
  }

  return (
    <>
      <AlumniCardList locale={locale} noPhotoCards={[]} photoCards={displayed} />

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        {pool.length > pageSize ? (
          <Button onClick={handleShuffle} type="button" variant="outline">
            <RefreshCw aria-hidden="true" className="mr-2 h-4 w-4" />
            {isEn ? "Shuffle Scholars" : "换一批"}
          </Button>
        ) : null}
        <Button asChild>
          <Link href={directoryHref}>
            {isEn ? "Browse Directory by Cohort" : "按期数查看全部学员"}
          </Link>
        </Button>
      </div>
    </>
  );
};
