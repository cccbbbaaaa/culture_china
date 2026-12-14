import { unstable_cache } from "next/cache";

import { and, asc, desc, eq, inArray, isNotNull, isNull, or, sql } from "drizzle-orm";

import { activityMedia, alumniProfiles, externalResources, mediaAssets } from "@/db/schema";
import { buildMediaUrl, CACHE_TAGS, PUBLIC_REVALIDATE_SECONDS } from "@/lib/cache";
import { db } from "@/lib/db";
import { formatAlumniNameEn } from "@/lib/i18n/alumni-en";
import { translateMajorToEn } from "@/lib/i18n/majors-en";
import { getTypesBySection } from "@/lib/resource-types";

const hasValidEnglishBio = and(
  isNotNull(alumniProfiles.bioEn),
  sql`${alumniProfiles.bioEn} ~ '[A-Za-z]{3,}'`
);

/**
 * 1. 首页轮播图查询（缓存 300s）
 */
export const getCachedHeroSlides = unstable_cache(
  async () => {
    const heroRows = await db
      .select({
        title: activityMedia.title,
        subtitle: activityMedia.subtitle,
        linkUrl: activityMedia.linkUrl,
        assetId: mediaAssets.id,
      })
      .from(activityMedia)
      .innerJoin(mediaAssets, eq(activityMedia.mediaId, mediaAssets.id))
      .where(and(eq(activityMedia.isActive, true), eq(activityMedia.slotKey, "home_hero")))
      .orderBy(activityMedia.sortOrder)
      .limit(10);

    return heroRows.map((row) => ({
      src: buildMediaUrl(row.assetId, "hero"),
      alt: `${row.title} / 轮播图片`,
      title: row.title,
      subtitle: row.subtitle ?? undefined,
      href: row.linkUrl ?? undefined,
    }));
  },
  ["public:hero-slides"],
  { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CACHE_TAGS.HOME_HERO] }
);

/**
 * 2. 首页近期活动动态（缓存 300s）
 */
export const getCachedLatestUpdates = unstable_cache(
  async () => {
    let rows = await db
      .select({
        title: externalResources.title,
        description: externalResources.summary,
        href: externalResources.url,
        tag: externalResources.type,
      })
      .from(externalResources)
      .where(or(eq(externalResources.isPinned, true), eq(externalResources.isFeatured, true)))
      .orderBy(
        desc(externalResources.isPinned),
        desc(externalResources.publishedAt),
        desc(externalResources.createdAt)
      )
      .limit(3);

    if (rows.length === 0) {
      rows = await db
        .select({
          title: externalResources.title,
          description: externalResources.summary,
          href: externalResources.url,
          tag: externalResources.type,
        })
        .from(externalResources)
        .orderBy(desc(externalResources.publishedAt), desc(externalResources.createdAt))
        .limit(3);
    }

    return rows;
  },
  ["public:latest-updates"],
  { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CACHE_TAGS.RESOURCES] }
);

/**
 * 3. 特色活动图库（缓存 300s）
 */
export const getCachedActivityGallery = unstable_cache(
  async () => {
    const items = await db
      .select({
        id: activityMedia.id,
        title: activityMedia.title,
        subtitle: activityMedia.subtitle,
        linkUrl: activityMedia.linkUrl,
        mediaId: activityMedia.mediaId,
        width: mediaAssets.width,
        height: mediaAssets.height,
        ratio: mediaAssets.ratio,
      })
      .from(activityMedia)
      .leftJoin(mediaAssets, eq(activityMedia.mediaId, mediaAssets.id))
      .where(and(eq(activityMedia.slotKey, "activities_gallery"), eq(activityMedia.isActive, true)))
      .orderBy(asc(activityMedia.sortOrder), desc(activityMedia.updatedAt));

    return items.map((item) => ({
      ...item,
      imageUrl: buildMediaUrl(item.mediaId, "gallery"),
    }));
  },
  ["public:activities-gallery"],
  { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CACHE_TAGS.ACTIVITIES_GALLERY] }
);

/**
 * 4. 外部推文资源分页查询（按 section 或精确 type，缓存 300s）
 */
export const getCachedResourcesBySection = (
  section: "activities" | "curriculum" | "admissions" | "stories",
  page: number,
  pageSize: number
) => {
  const safePage = Math.max(1, page);
  const safeSize = Math.min(24, Math.max(1, pageSize));
  const types = getTypesBySection(section);

  const runner = unstable_cache(
    async () => {
      if (types.length === 0) {
        return { resources: [], hasNext: false };
      }

      const offset = (safePage - 1) * safeSize;
      const rows = await db
        .select({
          title: externalResources.title,
          summary: externalResources.summary,
          url: externalResources.url,
          type: externalResources.type,
          publishedAt: externalResources.publishedAt,
        })
        .from(externalResources)
        .where(inArray(externalResources.type, types))
        .orderBy(desc(externalResources.publishedAt), desc(externalResources.createdAt))
        .limit(safeSize + 1)
        .offset(offset);

      return {
        resources: rows.slice(0, safeSize).map((item) => ({
          ...item,
          publishedAt: item.publishedAt ? item.publishedAt.toISOString() : null,
        })),
        hasNext: rows.length > safeSize,
      };
    },
    [`public:resources:section:${section}:p${safePage}:s${safeSize}`],
    { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CACHE_TAGS.RESOURCES] }
  );

  return runner();
};

export const getCachedResourcesByExactType = (typeValue: string, page: number, pageSize: number) => {
  const safePage = Math.max(1, page);
  const safeSize = Math.min(24, Math.max(1, pageSize));

  const runner = unstable_cache(
    async () => {
      const offset = (safePage - 1) * safeSize;
      const rows = await db
        .select({
          title: externalResources.title,
          summary: externalResources.summary,
          url: externalResources.url,
          type: externalResources.type,
          publishedAt: externalResources.publishedAt,
        })
        .from(externalResources)
        .where(eq(externalResources.type, typeValue))
        .orderBy(desc(externalResources.publishedAt), desc(externalResources.createdAt))
        .limit(safeSize + 1)
        .offset(offset);

      return {
        resources: rows.slice(0, safeSize).map((item) => ({
          ...item,
          publishedAt: item.publishedAt ? item.publishedAt.toISOString() : null,
        })),
        hasNext: rows.length > safeSize,
      };
    },
    [`public:resources:type:${typeValue}:p${safePage}:s${safeSize}`],
    { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CACHE_TAGS.RESOURCES] }
  );

  return runner();
};

export interface CachedResourceItem {
  title: string;
  summary: string | null;
  url: string;
  type: string;
  publishedAt: string | null;
}

export const getCachedAllResourcesBySection = (
  section: "activities" | "curriculum" | "admissions" | "stories"
) => {
  const types = getTypesBySection(section);

  const runner = unstable_cache(
    async (): Promise<CachedResourceItem[]> => {
      if (types.length === 0) return [];
      const rows = await db
        .select({
          title: externalResources.title,
          summary: externalResources.summary,
          url: externalResources.url,
          type: externalResources.type,
          publishedAt: externalResources.publishedAt,
        })
        .from(externalResources)
        .where(inArray(externalResources.type, types))
        .orderBy(desc(externalResources.publishedAt), desc(externalResources.createdAt))
        .limit(200);

      return rows.map((item) => ({
        ...item,
        publishedAt: item.publishedAt ? item.publishedAt.toISOString() : null,
      }));
    },
    [`public:resources:all:section:${section}`],
    { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CACHE_TAGS.RESOURCES] }
  );

  return runner();
};

export const getCachedAllResourcesByExactType = (typeValue: string) => {
  const runner = unstable_cache(
    async (): Promise<CachedResourceItem[]> => {
      const rows = await db
        .select({
          title: externalResources.title,
          summary: externalResources.summary,
          url: externalResources.url,
          type: externalResources.type,
          publishedAt: externalResources.publishedAt,
        })
        .from(externalResources)
        .where(eq(externalResources.type, typeValue))
        .orderBy(desc(externalResources.publishedAt), desc(externalResources.createdAt))
        .limit(200);

      return rows.map((item) => ({
        ...item,
        publishedAt: item.publishedAt ? item.publishedAt.toISOString() : null,
      }));
    },
    [`public:resources:all:type:${typeValue}`],
    { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CACHE_TAGS.RESOURCES] }
  );

  return runner();
};

const isPubliclyVisible = and(
  eq(alumniProfiles.isArchived, false),
  or(eq(alumniProfiles.allowBio, true), eq(alumniProfiles.allowPhoto, true))
);

/**
 * 5. 学员届次列表
 */
export const getCachedAlumniCohorts = (locale: "zh" | "en") => {
  const runner = unstable_cache(
    async () => {
      const baseWhere =
        locale === "en"
          ? and(isNotNull(alumniProfiles.cohort), isPubliclyVisible, eq(alumniProfiles.allowBio, true), hasValidEnglishBio)
          : and(isNotNull(alumniProfiles.cohort), isPubliclyVisible);

      const rows = await db
        .selectDistinct({ cohort: alumniProfiles.cohort })
        .from(alumniProfiles)
        .where(baseWhere);

      return rows
        .map((item) => item.cohort)
        .filter((value): value is number => typeof value === "number")
        .sort((a, b) => b - a);
    },
    [`public:alumni:cohorts:${locale}`],
    { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CACHE_TAGS.ALUMNI] }
  );

  return runner();
};

export interface CachedAlumniPhotoCard {
  id: number;
  name: string;
  cohort: number | null;
  major: string | null;
  bioZh: string | null;
  photoUrl: string;
  websiteUrl: string | null;
}

export interface CachedAlumniNoPhotoCard {
  id: number;
  name: string;
  cohort: number | null;
  major: string | null;
  bioZh: string | null;
  websiteUrl: string | null;
}

/**
 * 6. 按届次查询全部学员（严格遵守 isArchived / allowBio / allowPhoto 隐私开关）
 */
export const getCachedAlumniByCohort = (cohort: number, locale: "zh" | "en") => {
  const runner = unstable_cache(
    async (): Promise<{
      totalCount: number;
      photoCards: CachedAlumniPhotoCard[];
      noPhotoCards: CachedAlumniNoPhotoCard[];
    }> => {
      const baseWhere =
        locale === "en"
          ? and(eq(alumniProfiles.cohort, cohort), isPubliclyVisible, eq(alumniProfiles.allowBio, true), hasValidEnglishBio)
          : and(eq(alumniProfiles.cohort, cohort), isPubliclyVisible);

      const orderCol = locale === "en" ? asc(alumniProfiles.id) : desc(alumniProfiles.submissionTs);

      const [photoRows, noPhotoRows] = await Promise.all([
        db
          .select({
            id: alumniProfiles.id,
            name: alumniProfiles.name,
            cohort: alumniProfiles.cohort,
            major: alumniProfiles.major,
            bioZh: alumniProfiles.bioZh,
            bioEn: alumniProfiles.bioEn,
            allowBio: alumniProfiles.allowBio,
            assetId: mediaAssets.id,
            websiteUrl: alumniProfiles.websiteUrl,
          })
          .from(alumniProfiles)
          .innerJoin(mediaAssets, eq(alumniProfiles.photoAssetId, mediaAssets.id))
          .where(and(baseWhere, eq(alumniProfiles.allowPhoto, true), isNotNull(alumniProfiles.photoAssetId)))
          .orderBy(orderCol),
        db
          .select({
            id: alumniProfiles.id,
            name: alumniProfiles.name,
            cohort: alumniProfiles.cohort,
            major: alumniProfiles.major,
            bioZh: alumniProfiles.bioZh,
            bioEn: alumniProfiles.bioEn,
            allowBio: alumniProfiles.allowBio,
            websiteUrl: alumniProfiles.websiteUrl,
          })
          .from(alumniProfiles)
          .where(and(baseWhere, or(isNull(alumniProfiles.photoAssetId), eq(alumniProfiles.allowPhoto, false))))
          .orderBy(orderCol),
      ]);

      const photoCards: CachedAlumniPhotoCard[] = photoRows.map((row) => ({
        id: row.id,
        name: locale === "en" ? formatAlumniNameEn(row.name) : row.name,
        cohort: row.cohort,
        major: locale === "en" ? translateMajorToEn(row.major) : row.major,
        bioZh: row.allowBio ? (locale === "en" ? row.bioEn : row.bioZh) : null,
        photoUrl: buildMediaUrl(row.assetId, "avatar"),
        websiteUrl: row.websiteUrl,
      }));

      const noPhotoCards: CachedAlumniNoPhotoCard[] = noPhotoRows.map((row) => ({
        id: row.id,
        name: locale === "en" ? formatAlumniNameEn(row.name) : row.name,
        cohort: row.cohort,
        major: locale === "en" ? translateMajorToEn(row.major) : row.major,
        bioZh: row.allowBio ? (locale === "en" ? row.bioEn : row.bioZh) : null,
        websiteUrl: row.websiteUrl,
      }));

      return {
        totalCount: photoCards.length + noPhotoCards.length,
        photoCards,
        noPhotoCards,
      };
    },
    [`public:alumni:cohort:${locale}:${cohort}`],
    { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CACHE_TAGS.ALUMNI] }
  );

  return runner();
};

/**
 * 7. 学员风采随机展示池（严格遵守 isArchived / allowPhoto / allowBio 隐私开关）
 */
export const getCachedFeaturedAlumniPool = (locale: "zh" | "en") => {
  const runner = unstable_cache(
    async (): Promise<CachedAlumniPhotoCard[]> => {
      const baseWhere =
        locale === "en"
          ? and(
              isNotNull(alumniProfiles.photoAssetId),
              eq(alumniProfiles.isArchived, false),
              eq(alumniProfiles.allowPhoto, true),
              eq(alumniProfiles.allowBio, true),
              hasValidEnglishBio
            )
          : and(
              isNotNull(alumniProfiles.photoAssetId),
              eq(alumniProfiles.isArchived, false),
              eq(alumniProfiles.allowPhoto, true)
            );

      const rows = await db
        .select({
          id: alumniProfiles.id,
          name: alumniProfiles.name,
          cohort: alumniProfiles.cohort,
          major: alumniProfiles.major,
          bioZh: alumniProfiles.bioZh,
          bioEn: alumniProfiles.bioEn,
          allowBio: alumniProfiles.allowBio,
          assetId: mediaAssets.id,
          websiteUrl: alumniProfiles.websiteUrl,
        })
        .from(alumniProfiles)
        .innerJoin(mediaAssets, eq(alumniProfiles.photoAssetId, mediaAssets.id))
        .where(baseWhere)
        .orderBy(desc(alumniProfiles.cohort), asc(alumniProfiles.id));

      return rows.map((row) => ({
        id: row.id,
        name: locale === "en" ? formatAlumniNameEn(row.name) : row.name,
        cohort: row.cohort,
        major: locale === "en" ? translateMajorToEn(row.major) : row.major,
        bioZh: row.allowBio ? (locale === "en" ? row.bioEn : row.bioZh) : null,
        photoUrl: buildMediaUrl(row.assetId, "avatar"),
        websiteUrl: row.websiteUrl,
      }));
    },
    [`public:alumni:featured-pool:${locale}`],
    { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CACHE_TAGS.ALUMNI] }
  );

  return runner();
};

/**
 * 7b. 全量学员按届次目录（单次 SQL，严格遵守 isArchived / allowBio / allowPhoto 隐私开关）
 */
export interface CachedAlumniDirectoryData {
  cohorts: number[];
  byCohort: Record<
    number,
    {
      photoCards: CachedAlumniPhotoCard[];
      noPhotoCards: CachedAlumniNoPhotoCard[];
    }
  >;
}

export const getCachedAllAlumniDirectory = (locale: "zh" | "en") => {
  const runner = unstable_cache(
    async (): Promise<CachedAlumniDirectoryData> => {
      const baseWhere =
        locale === "en"
          ? and(isNotNull(alumniProfiles.cohort), isPubliclyVisible, eq(alumniProfiles.allowBio, true), hasValidEnglishBio)
          : and(isNotNull(alumniProfiles.cohort), isPubliclyVisible);

      const orderCol = locale === "en" ? asc(alumniProfiles.id) : desc(alumniProfiles.submissionTs);

      const rows = await db
        .select({
          id: alumniProfiles.id,
          name: alumniProfiles.name,
          cohort: alumniProfiles.cohort,
          major: alumniProfiles.major,
          bioZh: alumniProfiles.bioZh,
          bioEn: alumniProfiles.bioEn,
          allowBio: alumniProfiles.allowBio,
          allowPhoto: alumniProfiles.allowPhoto,
          assetId: mediaAssets.id,
          websiteUrl: alumniProfiles.websiteUrl,
        })
        .from(alumniProfiles)
        .leftJoin(mediaAssets, eq(alumniProfiles.photoAssetId, mediaAssets.id))
        .where(baseWhere)
        .orderBy(desc(alumniProfiles.cohort), orderCol);

      const byCohort: CachedAlumniDirectoryData["byCohort"] = {};

      for (const row of rows) {
        if (typeof row.cohort !== "number") continue;
        if (!byCohort[row.cohort]) {
          byCohort[row.cohort] = { photoCards: [], noPhotoCards: [] };
        }

        const formattedName = locale === "en" ? formatAlumniNameEn(row.name) : row.name;
        const formattedMajor = locale === "en" ? translateMajorToEn(row.major) : row.major;
        const bio = row.allowBio ? (locale === "en" ? row.bioEn : row.bioZh) : null;

        if (typeof row.assetId === "number" && row.allowPhoto) {
          byCohort[row.cohort].photoCards.push({
            id: row.id,
            name: formattedName,
            cohort: row.cohort,
            major: formattedMajor,
            bioZh: bio,
            photoUrl: buildMediaUrl(row.assetId, "avatar"),
            websiteUrl: row.websiteUrl,
          });
        } else {
          byCohort[row.cohort].noPhotoCards.push({
            id: row.id,
            name: formattedName,
            cohort: row.cohort,
            major: formattedMajor,
            bioZh: bio,
            websiteUrl: row.websiteUrl,
          });
        }
      }

      const cohorts = Object.keys(byCohort)
        .map((key) => Number.parseInt(key, 10))
        .filter((n) => Number.isFinite(n))
        .sort((a, b) => b - a);

      return { cohorts, byCohort };
    },
    [`public:alumni:all-directory:${locale}`],
    { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [CACHE_TAGS.ALUMNI] }
  );

  return runner();
};

/**
 * 8. 媒体资产路径查询缓存（assetId 不可变，缓存 30 天减少冷图回源查库 RTT）
 */
export const getCachedMediaStoragePath = (assetId: number) => {
  const runner = unstable_cache(
    async (): Promise<string | null> => {
      const rows = await db
        .select({ storagePath: mediaAssets.storagePath })
        .from(mediaAssets)
        .where(eq(mediaAssets.id, assetId))
        .limit(1);

      return rows[0]?.storagePath ?? null;
    },
    [`public:media-path:${assetId}`],
    { revalidate: 2592000, tags: [CACHE_TAGS.MEDIA_ASSETS] }
  );

  return runner();
};

/**
 * 内存洗牌随机取 N 条（不修改原数组）
 */
export const sampleRandomItems = <T>(items: readonly T[], limit: number): T[] => {
  if (items.length <= limit) return [...items];
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, limit);
};
