import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { and, eq, isNotNull, sql } from "drizzle-orm";

import { AlumniCardList } from "@/components/alumni/alumni-card-list";
import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import { alumniProfiles, mediaAssets } from "@/db/schema";
import { db } from "@/lib/db";
import { formatAlumniNameEn } from "@/lib/i18n/alumni-en";
import { translateMajorToEn } from "@/lib/i18n/majors-en";

export const metadata: Metadata = {
  title: "Scholars & Alumni",
  description: "Meet scholars and alumni across 17 cohorts of the Morningside Cultural China Scholars Program at Zhejiang University.",
};

export const dynamic = "force-dynamic";

interface EnglishAlumniPageProps {
  searchParams?: {
    refresh?: string;
  };
}

export default async function EnglishAlumniPage({ searchParams }: EnglishAlumniPageProps) {
  void searchParams?.refresh;

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "Scholars", href: "/en/alumni" },
          ]}
          subtitle="Interdisciplinary scholars and alumni from across Zhejiang University, pursuing scholarship, enterprise, and public leadership worldwide."
          title="Scholars & Alumni"
        />

        <Suspense fallback={<LoadingPanel />}>
          <RandomEnglishAlumniGrid />
        </Suspense>
      </PageEnter>
    </PageShell>
  );
}

const RandomEnglishAlumniGrid = async () => {
  const randomLimit = 6;
  const rows = await db
    .select({
      id: alumniProfiles.id,
      name: alumniProfiles.name,
      cohort: alumniProfiles.cohort,
      major: alumniProfiles.major,
      bioEn: alumniProfiles.bioEn,
      assetId: mediaAssets.id,
      websiteUrl: alumniProfiles.websiteUrl,
    })
    .from(alumniProfiles)
    .innerJoin(mediaAssets, eq(alumniProfiles.photoAssetId, mediaAssets.id))
    .where(
      and(
        isNotNull(alumniProfiles.photoAssetId),
        isNotNull(alumniProfiles.bioEn),
        sql`${alumniProfiles.bioEn} ~ '[A-Za-z]{3,}'`,
        eq(alumniProfiles.isArchived, false)
      )
    )
    .orderBy(sql`random()`)
    .limit(randomLimit);

  const photoCards = rows.map((row) => ({
    id: row.id,
    name: formatAlumniNameEn(row.name),
    cohort: row.cohort,
    major: translateMajorToEn(row.major),
    bioZh: row.bioEn,
    photoUrl: `/api/media/${row.assetId}`,
    websiteUrl: row.websiteUrl,
  }));

  return (
    <>
      <AlumniCardList locale="en" noPhotoCards={[]} photoCards={photoCards} />

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button asChild variant="outline">
          <Link prefetch={false} href={`/en/alumni?refresh=${Date.now()}`}>
            Shuffle Scholars
          </Link>
        </Button>
        <Button asChild>
          <Link prefetch={false} href="/en/alumni/profiles">
            Browse Directory by Cohort
          </Link>
        </Button>
      </div>
    </>
  );
};

const LoadingPanel = () => (
  <Panel className="py-16 text-center text-sm text-ink/60">
    <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-stone border-t-primary" />
    <p className="mt-4">Loading scholar profiles...</p>
  </Panel>
);
