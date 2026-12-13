import type { Metadata } from "next";

import { AlumniCardList } from "@/components/alumni/alumni-card-list";
import { CohortFilter } from "@/components/alumni/cohort-filter";
import { ShowMoreButton } from "@/components/alumni/show-more-button";
import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { getCachedAlumniByCohort, getCachedAlumniCohorts } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "各期学员",
  description: "按届次浏览历届文化中国学员名录。",
};

export const dynamic = "force-dynamic";

interface AlumniProfilesPageProps {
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

export default async function AlumniProfilesPage({ searchParams }: AlumniProfilesPageProps) {
  const cohorts = await getCachedAlumniCohorts("zh");

  const defaultCohort = cohorts[0] ?? null;
  const cohortFilter = parsePositiveInt(searchParams?.cohort ?? null) ?? defaultCohort;
  const take = Math.min(60, Math.max(6, parsePositiveInt(searchParams?.take ?? null) ?? 6));

  const cohortData =
    cohortFilter !== null
      ? await getCachedAlumniByCohort(cohortFilter, "zh")
      : { totalCount: 0, photoCards: [], noPhotoCards: [] };

  const visiblePhotoCards = cohortData.photoCards.slice(0, take);
  const remaining = Math.max(0, take - visiblePhotoCards.length);
  const visibleNoPhotoCards = cohortData.noPhotoCards.slice(0, remaining);

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "首页", href: "/" },
            { label: "学员风采", href: "/alumni" },
            { label: "各期学员", href: "/alumni/profiles" },
          ]}
          subtitle="按届次浏览历届文化中国学员名录与个人风采。"
          title="各期学员 / Alumni Profiles"
        />

        <Section title="按期数查看 / Browse by Cohort">
          <Panel>
            <CohortFilter cohorts={cohorts} currentCohort={cohortFilter} />

            <div className="mt-6">
              {cohortFilter === null ? (
                <div className="rounded-xl border border-stone/60 bg-canvas-pure p-6 text-sm text-ink/70">
                  暂无学员资料
                </div>
              ) : (
                <AlumniCardList
                  locale="zh"
                  noPhotoCards={visibleNoPhotoCards}
                  photoCards={visiblePhotoCards}
                />
              )}
            </div>

            {cohortFilter !== null ? (
              <ShowMoreButton
                cohort={cohortFilter}
                currentTake={take}
                totalCount={cohortData.totalCount}
              />
            ) : null}
          </Panel>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
