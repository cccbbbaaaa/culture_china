import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight, BookOpen, Clock3, Compass, ScrollText } from "lucide-react";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "课程介绍",
  description: "文化中国课程体系介绍。",
};

const UPCOMING_SECTIONS = [
  {
    title: "课程主线与年度主题",
    description: "按年度梳理经典会读与专题研讨脉络，帮助了解文化中国的核心议题与思想传统。",
    icon: BookOpen,
  },
  {
    title: "培养模块与学习路径",
    description: "系统呈现课堂研讨、经典研读、年度论坛与海内外访学之间的衔接关系。",
    icon: Compass,
  },
  {
    title: "历年书单与讲座资料",
    description: "汇集代表性课程大纲、推荐阅读书目与名家讲座精华，便于查阅与回溯。",
    icon: ScrollText,
  },
] as const;

export default function CurriculumOverviewPage() {
  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "首页", href: "/" },
            { label: "课程教学", href: "/curriculum" },
            { label: "课程介绍", href: "/curriculum/overview" },
          ]}
          subtitle="课程体系与历年专题资料正在系统整理中，敬请期待。"
          title="课程教学 · 课程介绍"
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.95fr)]">
          <Panel className="relative overflow-hidden border-primary/15 bg-[radial-gradient(circle_at_top_left,rgba(156,99,56,0.18),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(164,120,84,0.14),transparent_38%),linear-gradient(135deg,rgba(255,252,247,0.98),rgba(248,241,231,0.96))]">
            <div className="pointer-events-none absolute -right-10 top-8 hidden h-44 w-44 rounded-full border border-primary/10 bg-canvas/50 blur-2xl lg:block" />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.32em] text-primary/70">Curriculum Overview</p>
              <h2 className="mt-4 max-w-3xl font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                课程体系内容正在整理上线
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-ink/75">
                我们正在系统梳理历届文化中国的核心课程模块、经典阅读书单与名家专题讲座，完善后将在本页陆续呈现。在此期间，欢迎通过课程教学与新闻场记了解近期课堂与讲座动态。
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/curriculum">
                    浏览课程教学
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/curriculum/news">查看新闻场记</Link>
                </Button>
              </div>
            </div>
          </Panel>

          <Panel className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="rounded-full border border-primary/15 bg-primary/5 p-2 text-primary">
                  <Clock3 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-ink/50">Quick Links</p>
                  <p className="mt-1 text-lg font-serif font-semibold text-ink">当前可浏览</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <Link
                  className="group flex items-center justify-between rounded-2xl border border-stone/70 bg-canvas/pure px-4 py-4 transition hover:border-primary/40 hover:bg-primary/5"
                  href="/curriculum"
                >
                  <div>
                    <p className="font-serif text-base font-semibold text-ink">课程教学总览</p>
                    <p className="mt-1 text-sm text-ink/65">查看近期课程动态与精选课堂回顾。</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-ink/45 transition group-hover:translate-x-0.5 group-hover:text-primary" />
                </Link>
                <Link
                  className="group flex items-center justify-between rounded-2xl border border-stone/70 bg-canvas/pure px-4 py-4 transition hover:border-primary/40 hover:bg-primary/5"
                  href="/curriculum/news"
                >
                  <div>
                    <p className="font-serif text-base font-semibold text-ink">新闻场记</p>
                    <p className="mt-1 text-sm text-ink/65">阅读历次名家讲座与课程活动纪实。</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-ink/45 transition group-hover:translate-x-0.5 group-hover:text-primary" />
                </Link>
              </div>
            </div>
          </Panel>
        </div>

        <Section
          description="以下模块正在逐步校订与归档，完成后将在本页陆续发布。"
          title="即将呈现 / Upcoming"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {UPCOMING_SECTIONS.map((item) => {
              const Icon = item.icon;

              return (
                <Panel key={item.title} className="h-full border-stone/80">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-serif font-semibold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink/70">{item.description}</p>
                </Panel>
              );
            })}
          </div>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
