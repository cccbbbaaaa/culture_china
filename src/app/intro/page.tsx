import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { PageEnter } from "@/components/shared/page-enter";
import { Button } from "@/components/ui/button";
import { SITE_STATS } from "@/lib/site-stats";

export const metadata: Metadata = {
  title: "计划介绍",
  description: "了解浙大晨兴文化中国学者计划的使命、课程与师资体系。",
};

export default function IntroPage() {
  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[{ label: "首页", href: "/" }, { label: "计划介绍", href: "/intro" }]}
          subtitle="非学分制、跨学科精英培养：秉承中华文化精神，具全球视野。"
          title="计划介绍 / Program Introduction"
        />

        <Section title="项目概览 / Overview">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Panel className="flex flex-col justify-between border-primary/15 bg-gradient-to-br from-canvas-pure via-canvas-pure to-[#fbf7f2] lg:col-span-2">
              <div className="space-y-4 text-base leading-relaxed tracking-wide text-ink/85">
                <p className="font-serif text-lg text-ink sm:text-xl">
                  浙江大学晨兴文化中国人才计划创办于 {SITE_STATS.foundedYear} 年，致力于培养秉承中华文化精神、具有全球视野的未来社会各界领袖。
                </p>
                <p className="text-sm leading-relaxed text-ink/70 sm:text-base">
                  项目采用非学分制、跨学科小班研讨与导师制培养模式，融合经典会读、年度论坛、海内外访学与公益实践，帮助青年学子在传统与当代、中国与世界的对话中确立人生坐标。
                </p>
              </div>
              <p className="mt-5 border-t border-stone/60 pt-4 text-sm text-ink/60">
                最新课程、访学与招生讯息，请关注官方微信公众号“文化中国成才俱乐部”。
              </p>
            </Panel>

            <Panel className="flex flex-col justify-between border-primary/15 bg-[radial-gradient(circle_at_top_right,rgba(150,46,42,0.08),transparent_60%),linear-gradient(180deg,#ffffff_0%,#faf5ee_100%)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/65">At a Glance</p>
                <dl className="mt-5 space-y-3.5">
                  <div className="flex items-baseline justify-between border-b border-primary/10 pb-2.5">
                    <dt className="text-sm text-ink/70">累计培养</dt>
                    <dd className="font-serif text-2xl font-semibold text-primary">{SITE_STATS.cohorts} 期</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-primary/10 pb-2.5">
                    <dt className="text-sm text-ink/70">学员规模</dt>
                    <dd className="font-serif text-2xl font-semibold text-primary">{SITE_STATS.totalAlumni} 人</dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="text-sm text-ink/70">已结业学员</dt>
                    <dd className="font-serif text-2xl font-semibold text-primary">{SITE_STATS.graduatedAlumni} 人</dd>
                  </div>
                </dl>
              </div>
              <p className="mt-5 text-xs text-ink/55">{SITE_STATS.asOfLabel}统计</p>
            </Panel>
          </div>
        </Section>

        <Section title="核心理念 / Mission & Principles">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Panel>
              <h3 className="text-lg font-serif font-semibold text-ink">使命 / Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                “为天地立心，为生民立命，为往圣继绝学，为万世开太平。” 培养兼具理想与担当的未来领袖。
              </p>
            </Panel>
            <Panel>
              <h3 className="text-lg font-serif font-semibold text-ink">培养维度 / Horizon · Empathy · Perspective</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">视域（全球广度）· 情感（文化认同）· 观点（独立思考）。</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">教学路径：认知 → 体验 → 反思 → 笃行。</p>
            </Panel>
            <Panel>
              <h3 className="text-lg font-serif font-semibold text-ink">导师与社群</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                邀请国内外学者、企业家、社会领袖担任导师，形成高黏性的“文中人”校友网络与终身关注。
              </p>
            </Panel>
          </div>
        </Section>

        <Section
          description="进一步了解项目的历史渊源、培养理念与导师阵容。"
          title="核心页面 / Core Pages"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Panel className="flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-serif font-semibold text-ink">使命背景 / Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">项目发起历史、核心愿景与精神坐标。</p>
              </div>
              <div className="mt-5">
                <Button asChild className="border-primary/25 text-primary hover:border-primary hover:bg-primary/5" variant="outline">
                  <Link href="/intro/mission">了解使命背景 →</Link>
                </Button>
              </div>
            </Panel>

            <Panel className="flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-serif font-semibold text-ink">培养宗旨 / Purpose</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">核心教育理念、培养维度与成长路径。</p>
              </div>
              <div className="mt-5">
                <Button asChild className="border-primary/25 text-primary hover:border-primary hover:bg-primary/5" variant="outline">
                  <Link href="/intro/purpose">了解培养宗旨 →</Link>
                </Button>
              </div>
            </Panel>

            <Panel className="flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-serif font-semibold text-ink">师资嘉宾 / Faculty</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">海内外学界与业界授课导师及特邀嘉宾名录。</p>
              </div>
              <div className="mt-5">
                <Button asChild className="border-primary/25 text-primary hover:border-primary hover:bg-primary/5" variant="outline">
                  <Link href="/intro/faculty">浏览师资名录 →</Link>
                </Button>
              </div>
            </Panel>
          </div>
        </Section>

        <Section title="运作与成果 / Operations & Outcomes">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Panel>
              <h3 className="text-lg font-serif font-semibold text-ink">选拔与培养</h3>
              <ul className="mt-2 space-y-3 font-serif text-base leading-relaxed tracking-wide text-ink/75">
                <li>· 每年全校跨专业选拔约 30 人，独立成班，导师制+小班研讨。</li>
                <li>· 核心活动：经典会读、年度论坛、海外/境外访学、公益实践、内部沙龙。</li>
                <li>· 教学原则：认知—体验—反思—笃行，强调知行合一。</li>
              </ul>
            </Panel>
            <Panel>
              <h3 className="text-lg font-serif font-semibold text-ink">校友与去向</h3>
              <ul className="mt-2 space-y-3 font-serif text-base leading-relaxed tracking-wide text-ink/75">
                <li>
                  · {SITE_STATS.asOfLabel}累计培养 {SITE_STATS.cohorts} 期 {SITE_STATS.totalAlumni} 人，已结业学员 {SITE_STATS.graduatedAlumni} 人。
                </li>
                <li>
                  · 历届结业学员中，{SITE_STATS.outcomes.overseasStudyRate} 赴哈佛、MIT、剑桥等海外顶尖学府深造；{SITE_STATS.outcomes.domesticStudyRate} 在北大、清华、浙大、复旦等国内高校继续深造；{SITE_STATS.outcomes.careerAndStartupRate} 创业或投身职业发展。
                </li>
                <li>· 涌现罗德学者、富布莱特学者、知名创业者与公共领袖。</li>
              </ul>
              <p className="mt-4 text-xs text-ink/55">{SITE_STATS.outcomes.footnote}</p>
            </Panel>
          </div>
        </Section>

        <Section title="资料与专栏 / Resources">
          <Link
            className="group flex items-center justify-between rounded-2xl border border-stone bg-canvas-pure p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            href="/intro/zhou"
          >
            <div>
              <h3 className="font-serif text-lg font-semibold text-ink transition-colors group-hover:text-primary">
                周老师专栏 / Column
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                阅读周生春教授关于文化中国、人文教育与当代思考的专栏文章与随笔精选。
              </p>
            </div>
            <ArrowRight className="ml-4 h-5 w-5 shrink-0 text-ink/45 transition group-hover:translate-x-1 group-hover:text-primary" />
          </Link>
        </Section>
      </PageEnter>
    </PageShell>
  );
}





