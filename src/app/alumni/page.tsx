import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { AlumniCardList } from "@/components/alumni/alumni-card-list";
import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import {
  getCachedFeaturedAlumniPool,
  getCachedResourcesBySection,
  sampleRandomItems,
} from "@/lib/cached-queries";
import { getResourceTypeLabel } from "@/lib/resource-types";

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
  const pool = await getCachedFeaturedAlumniPool("zh");
  const sampled = sampleRandomItems(pool, 6);

  return (
    <>
      {sampled.length === 0 ? (
        <Panel className="text-sm text-ink/60">学员风采资料整理中，敬请期待。</Panel>
      ) : (
        <AlumniCardList locale="zh" noPhotoCards={[]} photoCards={sampled} />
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
  const { resources: rows } = await getCachedResourcesBySection("stories", 1, 3);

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
              {new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" }).format(
                item.publishedAt ? new Date(item.publishedAt) : new Date()
              )}
            </p>
            <h3 className="mt-2 font-serif text-base font-semibold text-ink group-hover:text-primary">{item.title}</h3>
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
