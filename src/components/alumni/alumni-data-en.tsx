import { and, asc, count, eq, isNotNull, isNull, sql } from "drizzle-orm";

import { AlumniCardList } from "@/components/alumni/alumni-card-list";
import { alumniProfiles, mediaAssets } from "@/db/schema";
import { db } from "@/lib/db";
import { formatAlumniNameEn } from "@/lib/i18n/alumni-en";
import { translateMajorToEn } from "@/lib/i18n/majors-en";

interface EnglishAlumniDataProps {
  cohort: number | null;
  take: number;
}

const hasEnglishBio = and(
  isNotNull(alumniProfiles.bioEn),
  sql`${alumniProfiles.bioEn} ~ '[A-Za-z]{3,}'`
);

export const EnglishAlumniData = async ({ cohort, take }: EnglishAlumniDataProps) => {
  if (cohort === null) {
    return (
      <div className="rounded-xl border border-stone/60 bg-canvas-pure p-6 text-sm text-ink/70">
        No scholar profiles available yet.
      </div>
    );
  }

  const baseWhere = and(
    eq(alumniProfiles.cohort, cohort),
    eq(alumniProfiles.isArchived, false),
    hasEnglishBio
  );

  // 并行查询有照片人数与有照片记录，减少跨洋数据库 RTT
  const [photoCountResult, photoRows] = await Promise.all([
    db
      .select({ value: count() })
      .from(alumniProfiles)
      .where(and(baseWhere, isNotNull(alumniProfiles.photoAssetId))),
    db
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
      .where(and(baseWhere, isNotNull(alumniProfiles.photoAssetId)))
      .orderBy(asc(alumniProfiles.id))
      .limit(take),
  ]);

  const photoCount = photoCountResult[0]?.value ?? 0;
  const noPhotoTake = Math.max(0, take - photoCount);

  const noPhotoRows =
    noPhotoTake > 0
      ? await db
          .select({
            id: alumniProfiles.id,
            name: alumniProfiles.name,
            cohort: alumniProfiles.cohort,
            major: alumniProfiles.major,
            bioEn: alumniProfiles.bioEn,
            websiteUrl: alumniProfiles.websiteUrl,
          })
          .from(alumniProfiles)
          .where(and(baseWhere, isNull(alumniProfiles.photoAssetId)))
          .orderBy(asc(alumniProfiles.id))
          .limit(noPhotoTake)
      : [];

  const photoCards = photoRows.map((row) => ({
    id: row.id,
    name: formatAlumniNameEn(row.name),
    cohort: row.cohort,
    major: translateMajorToEn(row.major),
    bioZh: row.bioEn,
    photoUrl: `/api/media/${row.assetId}`,
    websiteUrl: row.websiteUrl,
  }));

  const noPhotoCards = noPhotoRows.map((row) => ({
    id: row.id,
    name: formatAlumniNameEn(row.name),
    cohort: row.cohort,
    major: translateMajorToEn(row.major),
    bioZh: row.bioEn,
    websiteUrl: row.websiteUrl,
  }));

  return <AlumniCardList locale="en" noPhotoCards={noPhotoCards} photoCards={photoCards} />;
};
