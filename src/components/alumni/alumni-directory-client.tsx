"use client";

import { useEffect, useState } from "react";

import { AlumniCardList } from "@/components/alumni/alumni-card-list";
import { Button } from "@/components/ui/button";
import type { CachedAlumniDirectoryData } from "@/lib/cached-queries";

interface AlumniDirectoryClientProps {
  data: CachedAlumniDirectoryData;
  basePath: string;
  locale?: "zh" | "en";
}

const DEFAULT_TAKE = 6;
const MAX_TAKE = 60;

const parsePositiveInt = (value: string | null) => {
  if (!value) return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

export const AlumniDirectoryClient = ({
  data,
  basePath,
  locale = "zh",
}: AlumniDirectoryClientProps) => {
  const isEn = locale === "en";
  const defaultCohort = data.cohorts[0] ?? null;

  const [selectedCohort, setSelectedCohort] = useState<number | null>(defaultCohort);
  const [take, setTake] = useState<number>(DEFAULT_TAKE);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlCohort = parsePositiveInt(params.get("cohort"));
    const urlTake = parsePositiveInt(params.get("take"));

    if (urlCohort !== null && data.byCohort[urlCohort]) {
      setSelectedCohort(urlCohort);
    }
    if (urlTake !== null) {
      setTake(Math.min(MAX_TAKE, Math.max(DEFAULT_TAKE, urlTake)));
    }
  }, [data.byCohort]);

  const syncUrl = (nextCohort: number, nextTake: number) => {
    const params = new URLSearchParams();
    params.set("cohort", String(nextCohort));
    if (nextTake !== DEFAULT_TAKE) {
      params.set("take", String(nextTake));
    }
    window.history.replaceState(null, "", `${basePath}?${params.toString()}`);
  };

  const handleCohortChange = (nextCohort: number) => {
    setSelectedCohort(nextCohort);
    setTake(DEFAULT_TAKE);
    syncUrl(nextCohort, DEFAULT_TAKE);
  };

  const handleShowMore = () => {
    if (selectedCohort === null) return;
    const nextTake = Math.min(MAX_TAKE, take + DEFAULT_TAKE);
    setTake(nextTake);
    syncUrl(selectedCohort, nextTake);
  };

  const cohortGroup = selectedCohort !== null ? data.byCohort[selectedCohort] : undefined;
  const photoCards = cohortGroup?.photoCards ?? [];
  const noPhotoCards = cohortGroup?.noPhotoCards ?? [];
  const totalCount = photoCards.length + noPhotoCards.length;

  const visiblePhotoCards = photoCards.slice(0, take);
  const remaining = Math.max(0, take - visiblePhotoCards.length);
  const visibleNoPhotoCards = noPhotoCards.slice(0, remaining);
  const shownCount = visiblePhotoCards.length + visibleNoPhotoCards.length;

  return (
    <>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-ink/70" htmlFor="cohort-select">
            {isEn ? "Select Cohort" : "选择期数 / Select cohort"}
          </label>
          <div className="relative w-full sm:w-64">
            <select
              className="w-full appearance-none rounded-xl border border-stone bg-canvas-pure px-4 py-2 text-sm text-ink shadow-sm transition focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              id="cohort-select"
              onChange={(event) => {
                const value = Number.parseInt(event.target.value, 10);
                if (!Number.isNaN(value)) {
                  handleCohortChange(value);
                }
              }}
              value={selectedCohort ?? ""}
            >
              {selectedCohort === null ? (
                <option value="">{isEn ? "Select a cohort" : "选择期数"}</option>
              ) : null}
              {data.cohorts.map((cohort) => (
                <option key={cohort} value={cohort}>
                  {isEn ? `Cohort ${cohort}` : `第 ${cohort} 期`}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-ink/50">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
        {selectedCohort !== null ? (
          <p className="text-xs text-ink/55 sm:text-sm">
            {isEn
              ? `${totalCount} scholar ${totalCount === 1 ? "profile" : "profiles"} with English bio in Cohort ${selectedCohort}`
              : `第 ${selectedCohort} 期共收录 ${totalCount} 位学员`}
          </p>
        ) : null}
      </div>

      <div className="mt-4 sm:mt-6">
        {selectedCohort === null ? (
          <div className="rounded-xl border border-stone/60 bg-canvas-pure p-6 text-sm text-ink/70">
            {isEn ? "No scholar profiles available yet." : "暂无学员资料"}
          </div>
        ) : (
          <AlumniCardList
            locale={locale}
            noPhotoCards={visibleNoPhotoCards}
            photoCards={visiblePhotoCards}
          />
        )}
      </div>

      {shownCount < totalCount ? (
        <div className="mt-6 flex justify-center">
          <Button onClick={handleShowMore} type="button" variant="outline">
            {isEn ? "Show more" : "显示更多 / Show more"}
          </Button>
        </div>
      ) : null}
    </>
  );
};
