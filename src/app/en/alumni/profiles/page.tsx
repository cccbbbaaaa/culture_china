import type { Metadata } from "next";

import { AlumniCardList } from "@/components/alumni/alumni-card-list";
import { CohortFilter } from "@/components/alumni/cohort-filter";
import { ShowMoreButton } from "@/components/alumni/show-more-button";
import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { getCachedAlumniByCohort, getCachedAlumniCohorts } from "@/lib/cached-queries";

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

export default async function EnglishAlumniProfilesPage({ searchParams }: EnglishAlumniProfilesPageProps) {
  const cohorts = await getCachedAlumniCohorts("en");

  const defaultCohort = cohorts[0] ?? null;
  const cohortFilter = parsePositiveInt(searchParams?.cohort ?? null) ?? defaultCohort;
  const take = Math.min(60, Math.max(6, parsePositiveInt(searchParams?.take ?? null) ?? 6));

  const cohortData =
    cohortFilter !== null
      ? await getCachedAlumniByCohort(cohortFilter, "en")
      : { totalCount: 0, photoCards: [], noPhotoCards: [] };

  const visiblePhotoCards = cohortData.photoCards.slice(0, take);
  const remaining = Math.max(0, take - visiblePhotoCards.length);
  const visibleNoPhotoCards = cohortData.noPhotoCards.slice(0, remaining);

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
              {cohortFilter === null ? (
                <div className="rounded-xl border border-stone/60 bg-canvas-pure p-6 text-sm text-ink/70">
                  No scholar profiles available yet.
                </div>
              ) : (
                <AlumniCardList
                  locale="en"
                  noPhotoCards={visibleNoPhotoCards}
                  photoCards={visiblePhotoCards}
                />
              )}
            </div>

            {cohortFilter !== null ? (
              <ShowMoreButton
                basePath="/en/alumni/profiles"
                cohort={cohortFilter}
                currentTake={take}
                locale="en"
                totalCount={cohortData.totalCount}
              />
            ) : null}
          </Panel>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
