import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { and, eq, isNotNull, sql } from "drizzle-orm";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import { alumniProfiles, mediaAssets } from "@/db/schema";
import { db } from "@/lib/db";
import { formatAlumniNameEn } from "@/lib/i18n/alumni-en";
import { translateMajorToEn } from "@/lib/i18n/majors-en";
import { isValidWebsiteUrl, normalizeUrl } from "@/lib/utils";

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

const cleanBioText = (bio: string) =>
  bio
    .split(/\n/g)
    .map((line) => line.trim())
    .filter(Boolean)
    .join(" ");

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
        sql`btrim(${alumniProfiles.bioEn}) <> ''`,
        eq(alumniProfiles.isArchived, false)
      )
    )
    .orderBy(sql`random()`)
    .limit(randomLimit);

  return (
    <>
      {rows.length === 0 ? (
        <Panel className="text-sm text-ink/60">Scholar profiles are being updated.</Panel>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {rows.map((row) => {
            const displayName = formatAlumniNameEn(row.name);
            const majorEn = translateMajorToEn(row.major);
            const cohortText = row.cohort ? `Cohort ${row.cohort}` : "Cohort N/A";
            const bioText = cleanBioText(row.bioEn ?? "");

            return (
              <div
                key={row.id}
                className="flex flex-col overflow-hidden rounded-xl border border-stone bg-canvas-pure shadow-sm transition hover:shadow-md sm:flex-row"
              >
                <div className="relative h-60 w-full bg-stone/15 sm:h-auto sm:min-h-[210px] sm:w-[152px] sm:shrink-0">
                  <Image
                    alt={`${displayName} portrait`}
                    className="object-cover object-top"
                    fill
                    sizes="(max-width: 640px) 100vw, 152px"
                    src={`/api/media/${row.assetId}`}
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-serif text-lg font-semibold tracking-wide text-ink">{displayName}</p>
                    <p className="mt-1 text-sm text-ink/65">
                      {majorEn ? `${cohortText} · ${majorEn}` : cohortText}
                    </p>

                    <div className="mt-3 text-sm leading-relaxed text-ink/75">
                      <p className="line-clamp-4 break-words">{bioText}</p>
                    </div>
                  </div>

                  {isValidWebsiteUrl(row.websiteUrl) ? (
                    <p className="mt-3 border-t border-stone/40 pt-3 text-sm text-ink/70">
                      Website:{" "}
                      <a
                        className="break-all text-primary hover:underline"
                        href={normalizeUrl(row.websiteUrl)}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {row.websiteUrl}
                      </a>
                    </p>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      )}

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
