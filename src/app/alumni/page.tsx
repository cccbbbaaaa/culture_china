import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { and, desc, eq, inArray, isNotNull, sql } from "drizzle-orm";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import { alumniProfiles, externalResources, mediaAssets } from "@/db/schema";
import { getResourceTypeLabel, getTypesBySection } from "@/lib/resource-types";
import { isValidWebsiteUrl, normalizeUrl } from "@/lib/utils";
const STORY_TYPES = getTypesBySection("stories");

export const metadata: Metadata = {
  title: "学员风采",
  description: "各期学员风采与校友故事。",
};

export const dynamic = "force-dynamic";

interface AlumniPageProps {
  searchParams?: {
    refresh?: string;
  };
}

const splitBioLines = (bio: string) =>
  bio
    .split(/\n|；/g)
    .map((line) => line.trim())
    .filter(Boolean);

export default async function AlumniPage({ searchParams }: AlumniPageProps) {
  void searchParams?.refresh;

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[{ label: "首页", href: "/" }, { label: "学员风采", href: "/alumni" }]}
          subtitle="汇聚历届文化中国学子风采与校友故事。"
          title="学员风采 / Alumni Showcase"
        />

        <Suspense fallback={<LoadingPanel message="学员数据加载中..." />}>
          <RandomAlumniGrid />
        </Suspense>

        <Section
          className="mt-12"
          description="历届学员的随笔、人物访谈与专栏精选。"
          title="校友故事 / Stories"
        >
          <Suspense fallback={<LoadingPanel message="校友故事加载中..." />}>
            <StoriesPreview />
          </Suspense>
        </Section>
      </PageEnter>
    </PageShell>
  );
}

const RandomAlumniGrid = async () => {
  const randomLimit = 6;
  const photoRows = await db
    .select({
      id: alumniProfiles.id,
      name: alumniProfiles.name,
      cohort: alumniProfiles.cohort,
      major: alumniProfiles.major,
      bioZh: alumniProfiles.bioZh,
      assetId: mediaAssets.id,
      websiteUrl: alumniProfiles.websiteUrl,
    })
    .from(alumniProfiles)
    .innerJoin(mediaAssets, eq(alumniProfiles.photoAssetId, mediaAssets.id))
    .where(and(isNotNull(alumniProfiles.photoAssetId), eq(alumniProfiles.isArchived, false)))
    .orderBy(sql`random()`)
    .limit(randomLimit);

  const photoWithUrls = photoRows.map((row) => ({
    ...row,
    photoUrl: `/api/media/${row.assetId}`,
  }));

  return (
    <>
      {photoWithUrls.length === 0 ? (
        <Panel className="text-sm text-ink/60">学员风采资料整理中，敬请期待。</Panel>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {photoWithUrls.map((row) => {
            const bioLines = splitBioLines(row.bioZh ?? "");
            const fullBioText = bioLines.join("；");
            return (
              <div
                key={row.id}
                className="flex flex-col overflow-hidden rounded-xl border border-stone bg-canvas-pure shadow-sm transition hover:shadow-md sm:flex-row"
              >
                <div className="relative h-60 w-full bg-stone/15 sm:h-auto sm:min-h-[210px] sm:w-[152px] sm:shrink-0">
                  {row.photoUrl ? (
                    <Image
                      alt={`${row.name} 照片`}
                      className="object-cover object-top"
                      fill
                      sizes="(max-width: 640px) 100vw, 152px"
                      src={row.photoUrl}
                    />
                  ) : null}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-serif text-lg font-semibold tracking-wide text-ink">{row.name}</p>
                    <p className="mt-1 text-sm text-ink/65">
                      {row.cohort ? `第 ${row.cohort} 期` : "期数未知"}
                      {row.major ? ` · ${row.major}` : ""}
                    </p>

                    <div className="mt-3 text-sm leading-relaxed text-ink/75">
                      {fullBioText ? (
                        <p className="line-clamp-4 break-words">{fullBioText}</p>
                      ) : (
                        <p className="text-ink/50">暂无个人简介</p>
                      )}
                    </div>
                  </div>

                  {isValidWebsiteUrl(row.websiteUrl) ? (
                    <p className="mt-3 border-t border-stone/40 pt-3 text-sm text-ink/70">
                      个人主页：
                      <a
                        className="ml-1.5 break-all text-primary hover:underline"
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
          <Link prefetch={false} href={`/alumni?refresh=${Date.now()}`}>换一批</Link>
        </Button>
        <Button asChild>
          <Link prefetch={false} href="/alumni/profiles">
            按期数查看全部学员
          </Link>
        </Button>
      </div>
    </>
  );
};

const StoriesPreview = async () => {
  if (STORY_TYPES.length === 0) {
    return <Panel className="text-sm text-ink/60">校友故事整理中，敬请期待。</Panel>;
  }

  const rows = await db
    .select({
      title: externalResources.title,
      summary: externalResources.summary,
      url: externalResources.url,
      type: externalResources.type,
      publishedAt: externalResources.publishedAt,
    })
    .from(externalResources)
    .where(inArray(externalResources.type, STORY_TYPES))
    .orderBy(desc(externalResources.publishedAt), desc(externalResources.createdAt))
    .limit(3);

  if (rows.length === 0) {
    return <Panel className="text-sm text-ink/60">暂无校友随笔，敬请期待。</Panel>;
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {rows.map((item) => (
          <Link
            key={`${item.title}-${item.url}`}
            className="group flex h-full flex-col rounded-xl border border-stone bg-canvas-pure p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            href={item.url}
            prefetch={false}
            rel="noreferrer"
            target="_blank"
          >
            <p className="text-xs font-medium text-ink/60">
              {new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" }).format(item.publishedAt ?? new Date())}
            </p>
            <h3 className="mt-2 text-base font-serif font-semibold text-ink group-hover:text-primary">{item.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{item.summary || "点击阅读完整故事。"}</p>
            <div className="mt-4 text-xs text-ink/55">{getResourceTypeLabel(item.type)}</div>
          </Link>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <Button asChild size="lg">
          <Link prefetch={false} href="/alumni/stories">
            查看全部校友故事
          </Link>
        </Button>
      </div>
    </>
  );
};

const LoadingPanel = ({ message }: { message: string }) => (
  <Panel className="border-dashed py-16 text-center text-sm text-ink/60">
    <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-stone border-t-primary" />
    <p className="mt-4">{message}</p>
  </Panel>
);
