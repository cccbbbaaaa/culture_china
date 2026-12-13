import type { Metadata } from "next";
import { Suspense } from "react";

import { and, count, eq, isNotNull, sql } from "drizzle-orm";

import { EnglishAlumniData } from "@/components/alumni/alumni-data-en";
import { CohortFilter } from "@/components/alumni/cohort-filter";
import { ShowMoreButton } from "@/components/alumni/show-more-button";
import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { alumniProfiles } from "@/db/schema";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "Cohort Directory",
  description: "Browse scholars and alumni across all 17 cohorts of the Morningside Cultural China Scholars Program.",
};

export const dynamic = "force-dynamic";

interface EnglishAlumniProfilesPageProps {
  searchParams?: {
    cohort?: string;
    take?: string;
  };
}

const parsePositiveInt = (value: string | undefined | null) => {
  if (!value) return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

const hasEnglishBio = and(
  isNotNull(alumniProfiles.bioEn),
  sql`${alumniProfiles.bioEn} ~ '[A-Za-z]{3,}'`
);

export default async function EnglishAlumniProfilesPage({ searchParams }: EnglishAlumniProfilesPageProps) {
  const cohortsRaw = await db
    .selectDistinct({ cohort: alumniProfiles.cohort })
    .from(alumniProfiles)
    .where(and(isNotNull(alumniProfiles.cohort), eq(alumniProfiles.isArchived, false), hasEnglishBio));

  const cohorts = cohortsRaw
    .map((item) => item.cohort)
    .filter((value): value is number => typeof value === "number")
    .sort((a, b) => b - a);

  const defaultCohort = cohorts[0] ?? null;
  const cohortFilter = parsePositiveInt(searchParams?.cohort ?? null) ?? defaultCohort;
  const take = Math.min(60, Math.max(6, parsePositiveInt(searchParams?.take ?? null) ?? 6));

  const totalCount =
    cohortFilter !== null
      ? (
          await db
            .select({ value: count() })
            .from(alumniProfiles)
            .where(
              and(
                eq(alumniProfiles.cohort, cohortFilter),
                eq(alumniProfiles.isArchived, false),
                hasEnglishBio
              )
            )
        )[0]?.value ?? 0
      : 0;

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "Scholars", href: "/en/alumni" },
            { label: "Cohort Directory", href: "/en/alumni/profiles" },
          ]}
          subtitle="Browse scholars and alumni with English biographies across cohorts."
          title="Cohort Directory"
        />

        <Section title="Browse by Cohort">
          <Panel>
            <CohortFilter
              basePath="/en/alumni/profiles"
              cohorts={cohorts}
              currentCohort={cohortFilter}
              locale="en"
            />

            <div className="mt-6">
              <Suspense
                fallback={
                  <div className="flex min-h-[320px] items-center justify-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="h-10 w-10 animate-spin rounded-full border-4 border-stone/30 border-t-primary" />
                      <p className="text-sm text-ink/60">Loading scholar profiles...</p>
                    </div>
                  </div>
                }
              >
                <EnglishAlumniData cohort={cohortFilter} take={take} />
              </Suspense>
            </div>

            {cohortFilter !== null ? (
              <ShowMoreButton
                basePath="/en/alumni/profiles"
                cohort={cohortFilter}
                currentTake={take}
                locale="en"
                totalCount={totalCount}
              />
            ) : null}
          </Panel>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
