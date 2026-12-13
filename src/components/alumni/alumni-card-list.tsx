"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { motion } from "framer-motion";

import { isValidWebsiteUrl, normalizeUrl } from "@/lib/utils";

interface AlumniCard {
  id: number;
  name: string;
  cohort: number | null;
  major: string | null;
  bioZh: string | null;
  photoUrl: string | null;
  websiteUrl: string | null;
}

interface AlumniCardListProps {
  photoCards: AlumniCard[];
  noPhotoCards: Array<{
    id: number;
    name: string;
    cohort: number | null;
    major: string | null;
    bioZh: string | null;
    websiteUrl: string | null;
  }>;
  locale?: "zh" | "en";
}

const splitBioLines = (bio: string, isEn: boolean) => {
  const delimiter = isEn ? /\n/g : /\n|；/g;
  return bio
    .split(delimiter)
    .map((line) => line.trim())
    .filter(Boolean);
};

const formatCohortMajor = (cohort: number | null, major: string | null, isEn: boolean) => {
  const cohortText = cohort ? (isEn ? `Cohort ${cohort}` : `第 ${cohort} 期`) : isEn ? "Cohort N/A" : "期数未知";
  return major ? `${cohortText} · ${major}` : cohortText;
};

interface CollapsibleBioProps {
  bioLines: string[];
  emptyText?: string;
  isEn: boolean;
}

const CollapsibleBio = ({ bioLines, emptyText, isEn }: CollapsibleBioProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const clampRef = useRef<HTMLParagraphElement | null>(null);
  const fullBioText = bioLines.join(isEn ? " " : "；");

  useEffect(() => {
    if (isExpanded) return;
    const el = clampRef.current;
    if (!el) return;

    const measure = () => {
      setIsTruncated(el.scrollHeight > el.clientHeight + 1);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [fullBioText, isExpanded]);

  if (bioLines.length === 0) {
    return emptyText ? (
      <div className="mt-3 text-sm leading-relaxed text-ink/50">
        <p>{emptyText}</p>
      </div>
    ) : null;
  }

  return (
    <>
      <div className="mt-3 text-sm leading-relaxed text-ink/75">
        {isExpanded ? (
          <div className="space-y-1.5">
            {bioLines.map((line, idx) => (
              <p key={idx} className="break-words">
                {line}
              </p>
            ))}
          </div>
        ) : (
          <p ref={clampRef} className="line-clamp-3 break-words">
            {fullBioText}
          </p>
        )}
      </div>

      {isTruncated || isExpanded ? (
        <button
          className="mt-2 text-xs font-medium text-primary/85 transition hover:text-primary hover:underline"
          onClick={() => setIsExpanded((prev) => !prev)}
          type="button"
        >
          {isExpanded ? (isEn ? "Show less" : "收起简介") : isEn ? "Read more" : "展开全文"}
        </button>
      ) : null}
    </>
  );
};

export const AlumniCardList = ({ photoCards, noPhotoCards, locale = "zh" }: AlumniCardListProps) => {
  const isEn = locale === "en";

  if (photoCards.length === 0 && noPhotoCards.length === 0) {
    return (
      <div className="rounded-xl border border-stone/60 bg-canvas-pure p-6 text-sm text-ink/70">
        {isEn ? "No scholar profiles available for this cohort yet." : "暂无学员资料"}
      </div>
    );
  }

  return (
    <>
      {photoCards.length > 0 ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 gap-4 lg:grid-cols-2"
          initial={{ opacity: 0 }}
          key={`cards-${photoCards.map((c) => c.id).join("-")}`}
          transition={{ duration: 0.3 }}
        >
          {photoCards.map((row, index) => {
            const bioLines = splitBioLines(row.bioZh ?? "", isEn);

            return (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col overflow-hidden rounded-xl border border-stone bg-canvas-pure shadow-sm transition hover:shadow-md sm:flex-row"
                initial={{ opacity: 0, y: 20 }}
                key={row.id}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="relative h-60 w-full bg-stone/15 sm:h-auto sm:min-h-[210px] sm:w-[152px] sm:shrink-0">
                  {row.photoUrl ? (
                    <Image
                      alt={isEn ? `${row.name} portrait` : `${row.name} 照片 / photo`}
                      className="object-cover object-top"
                      fill
                      sizes="(max-width: 640px) 100vw, 152px"
                      src={row.photoUrl}
                      unoptimized
                    />
                  ) : null}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-serif text-lg font-semibold tracking-wide text-ink">{row.name}</p>
                    <p className="mt-1 text-sm text-ink/65">{formatCohortMajor(row.cohort, row.major, isEn)}</p>
                    <CollapsibleBio
                      bioLines={bioLines}
                      emptyText={isEn ? "Biography forthcoming." : "暂无个人简介"}
                      isEn={isEn}
                    />
                  </div>

                  {isValidWebsiteUrl(row.websiteUrl) ? (
                    <p className="mt-3 border-t border-stone/40 pt-3 text-sm text-ink/70">
                      {isEn ? "Website: " : "个人主页："}
                      <a
                        className="ml-1 break-all text-primary hover:underline"
                        href={normalizeUrl(row.websiteUrl)}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {row.websiteUrl}
                      </a>
                    </p>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      ) : null}

      {noPhotoCards.length > 0 ? (
        <motion.div
          animate={{ opacity: 1 }}
          className={photoCards.length > 0 ? "mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2" : "grid grid-cols-1 gap-4 lg:grid-cols-2"}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.3, delay: photoCards.length * 0.05 + 0.15 }}
        >
          {noPhotoCards.map((row, index) => {
            const bioLines = splitBioLines(row.bioZh ?? "", isEn);
            return (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col justify-between rounded-xl border border-stone/70 bg-canvas-pure p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                initial={{ opacity: 0, y: 20 }}
                key={row.id}
                transition={{ duration: 0.4, delay: (photoCards.length + index) * 0.05 + 0.15 }}
              >
                <div>
                  <p className="font-serif text-lg font-semibold tracking-wide text-ink">{row.name}</p>
                  <p className="mt-1 text-sm text-ink/65">{formatCohortMajor(row.cohort, row.major, isEn)}</p>
                  <CollapsibleBio bioLines={bioLines} isEn={isEn} />
                </div>
                {isValidWebsiteUrl(row.websiteUrl) ? (
                  <p className="mt-3 border-t border-stone/40 pt-3 text-sm text-ink/70">
                    {isEn ? "Website: " : "个人主页："}
                    <a
                      className="ml-1 break-all text-primary hover:underline"
                      href={normalizeUrl(row.websiteUrl)}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {row.websiteUrl}
                    </a>
                  </p>
                ) : null}
              </motion.div>
            );
          })}
        </motion.div>
      ) : null}
    </>
  );
};
