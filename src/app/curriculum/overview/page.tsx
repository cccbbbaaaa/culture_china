import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight, BookOpen, Compass, Mic2 } from "lucide-react";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import {
  COMPULSORY_MODULES,
  PRACTICAL_EXPERIENCES,
  SERIAL_LECTURES,
} from "@/lib/curriculum-data";

export const metadata: Metadata = {
  title: "课程介绍",
  description: "浙江大学晨兴文化中国人才计划十大课程模块（八门必修核心模块与两大系列讲座）及九项特色实践育人体系。",
};

const humanitiesModules = COMPULSORY_MODULES.filter((item) => item.pillar === "humanities");
const leadershipModules = COMPULSORY_MODULES.filter((item) => item.pillar === "leadership");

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
          subtitle="以人文经典为根基、以领导力与社会洞察为双翼，结合多元海内外实践，构成两年制跨学科荣誉培养体系。"
          title="课程介绍 / Curriculum Overview"
        />

        {/* 页内快捷导航 */}
        <nav aria-label="课程介绍快捷跳转" className="mb-5 flex flex-wrap gap-2.5">
          {[
            { href: "#compulsory-modules", label: `八大必修模块（${COMPULSORY_MODULES.length}）` },
            { href: "#lecture-series", label: `两大系列讲座（${SERIAL_LECTURES.length}）` },
            { href: "#practical-experience", label: `实践育人体系（${PRACTICAL_EXPERIENCES.length}）` },
          ].map((item) => (
            <a
              key={item.href}
              className="rounded-full border border-stone bg-canvas-pure px-4 py-1.5 text-sm text-ink/80 shadow-sm transition hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 总览引言卡 */}
        <section className="mb-4">
          <div className="relative overflow-hidden rounded-[28px] border border-primary/15 bg-[radial-gradient(circle_at_top_left,rgba(150,46,42,0.08),transparent_48%),radial-gradient(circle_at_bottom_right,rgba(226,186,62,0.12),transparent_45%),linear-gradient(135deg,#ffffff_0%,#fbf7f1_100%)] px-6 py-8 shadow-[0_12px_36px_-24px_rgba(150,46,42,0.22)] sm:px-10 sm:py-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-primary/30 via-accent/60 to-transparent"
            />
            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl border-l-[3px] border-primary pl-5 sm:pl-6">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary/65">
                  Ten-Module Curriculum
                </p>
                <p className="mt-3 font-serif text-xl font-medium leading-relaxed text-ink sm:text-2xl">
                  项目课程体系由十大模块构成，包含八门必修核心模块与两大系列专题讲座；学员在保持原主修专业学习的基础上，于两年内完成全部模块修习。
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
                  课程强调“博学、审问、慎思、明辨、笃行”与“知行合一、经世致用”，采用 30 人小班研讨、海内外名师授课与终身制导师陪伴。
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3 lg:flex-col">
                <Button asChild>
                  <Link href="/curriculum">
                    近期课程教学
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/curriculum/news">浏览新闻场记</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 八大必修模块 */}
        <div className="scroll-mt-28" id="compulsory-modules">
        <Section
          description="贯通中西古典人文与当代领导力、社会分析，构筑文理兼修的知识底色。"
          title="八大必修模块 / Compulsory Modules"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* 左列：中华经典与文明史 */}
            <Panel className="border-primary/15 bg-gradient-to-b from-canvas-pure to-[#fbf7f2]">
              <div className="flex items-center gap-3 border-b border-primary/10 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary/60">
                    Humanities & Civilizations
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-ink">人文经典与文明视野</h3>
                </div>
              </div>

              <div className="mt-5 divide-y divide-stone/50">
                {humanitiesModules.map((mod) => (
                  <div key={mod.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/5 font-serif text-sm font-semibold text-primary">
                      {mod.id}
                    </span>
                    <div>
                      <h4 className="font-serif text-base font-semibold text-ink sm:text-lg">{mod.titleZh}</h4>
                      <p className="mt-0.5 text-xs tracking-wide text-ink/50">{mod.titleEn}</p>
                      {mod.detailZh ? (
                        <p className="mt-2 text-sm leading-relaxed text-ink/75">{mod.detailZh}</p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </Panel>

            {/* 右列：领导力与社会分析 */}
            <Panel className="border-stone/80 bg-canvas-pure">
              <div className="flex items-center gap-3 border-b border-stone/60 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink/8 text-ink">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ink/50">
                    Leadership & Social Analysis
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-ink">领导力与社会洞察</h3>
                </div>
              </div>

              <div className="mt-5 divide-y divide-stone/50">
                {leadershipModules.map((mod) => (
                  <div key={mod.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone bg-canvas font-serif text-sm font-semibold text-ink/80">
                      {mod.id}
                    </span>
                    <div>
                      <h4 className="font-serif text-base font-semibold text-ink sm:text-lg">{mod.titleZh}</h4>
                      <p className="mt-0.5 text-xs tracking-wide text-ink/50">{mod.titleEn}</p>
                      {mod.detailZh ? (
                        <p className="mt-2 text-sm leading-relaxed text-ink/75">{mod.detailZh}</p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </Section>
        </div>

        {/* 两大系列讲座 */}
        <div className="scroll-mt-28" id="lecture-series">
        <Section
          description="配合必修核心课程，邀请各领域名家开设人文礼仪与时代前沿系列讲座。"
          title="两大系列讲座 / Lecture Series"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERIAL_LECTURES.map((lecture) => (
              <Panel
                key={lecture.id}
                className="flex items-start gap-4 border-primary/15 bg-canvas-pure transition hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Mic2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h3 className="font-serif text-lg font-semibold text-ink">{lecture.titleZh}</h3>
                    <span className="text-xs tracking-wide text-ink/50">{lecture.titleEn}</span>
                  </div>
                  {lecture.detailZh ? (
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{lecture.detailZh}</p>
                  ) : null}
                </div>
              </Panel>
            ))}
          </div>
        </Section>
        </div>

        {/* 九大实践育人体系 */}
        <div className="scroll-mt-28" id="practical-experience">
        <Section
          description="从海内外访学、年度论坛到公益实践与经典会读，让思想在真实世界中落地生根。"
          title="实践育人体系 / Practical Experience"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICAL_EXPERIENCES.map((item, index) => (
              <Panel
                key={item.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-stone/75 bg-canvas-pure p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-ink">{item.titleZh}</h3>
                      <p className="mt-0.5 text-xs tracking-wide text-ink/50">{item.titleEn}</p>
                    </div>
                    <span className="rounded-full border border-primary/15 bg-primary/5 px-2.5 py-0.5 font-serif text-xs text-primary/70">
                      {`0${index + 1}`}
                    </span>
                  </div>
                  {item.highlightZh ? (
                    <p className="mt-3 font-serif text-sm font-medium text-primary">{item.highlightZh}</p>
                  ) : null}
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">{item.descriptionZh}</p>
                </div>
              </Panel>
            ))}
          </div>
        </Section>
        </div>
      </PageEnter>
    </PageShell>
  );
}
