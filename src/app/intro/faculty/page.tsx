import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ArrowRight, ExternalLink } from "lucide-react";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import {
  DISTINGUISHED_GUESTS,
  DISTINGUISHED_PROFESSORS,
  FEATURED_MENTORS,
  SPECIAL_REMEMBRANCE,
} from "@/lib/faculty-data";

export const metadata: Metadata = {
  title: "师资嘉宾",
  description: "汇聚海内外顶尖学府特聘授课教授、政商学界特邀嘉宾及特别缅怀师长名录。",
};

export default function IntroFacultyPage() {
  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "首页", href: "/" },
            { label: "计划介绍", href: "/intro" },
            { label: "师资嘉宾", href: "/intro/faculty" },
          ]}
          subtitle="汇聚海内外顶尖高校教授与政商学界杰出人士，共同担任授课导师与嘉宾，陪伴文化中国学子终身成长。"
          title="师资嘉宾 / Our Mentors"
        />

        {/* 分组快捷跳转 */}
        <nav aria-label="师资分组快捷导航" className="mb-2 flex flex-wrap gap-2.5">
          {[
            { href: "#featured-mentors", label: `导师风采（${FEATURED_MENTORS.length}）` },
            { href: "#distinguished-professors", label: `特聘授课教授（${DISTINGUISHED_PROFESSORS.length}）` },
            { href: "#distinguished-guests", label: `特邀嘉宾（${DISTINGUISHED_GUESTS.length}）` },
            { href: "#special-remembrance", label: `特别缅怀（${SPECIAL_REMEMBRANCE.length}）` },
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

        {/* 精选有照导师 */}
        <div className="scroll-mt-28" id="featured-mentors">
        <Section
          description="部分常驻与代表性授课导师简介，点击姓名可查阅公开资料。"
          title="导师风采 / Featured Mentors"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_MENTORS.map((mentor) => (
              <Panel key={mentor.name} className="flex h-full flex-col">
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-stone/15">
                  <Image
                    alt={mentor.name}
                    className="h-full w-full object-cover object-top"
                    height={800}
                    src={mentor.img}
                    width={1200}
                  />
                </div>
                <div className="mt-4 flex-1">
                  {mentor.url ? (
                    <Link
                      className="group inline-flex items-center gap-2"
                      href={mentor.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <h3 className="font-serif text-lg font-semibold text-ink transition-colors group-hover:text-primary">
                        {mentor.name}
                      </h3>
                      <ExternalLink className="h-4 w-4 text-ink/50 transition-colors group-hover:text-primary" />
                    </Link>
                  ) : (
                    <h3 className="font-serif text-lg font-semibold text-ink">{mentor.name}</h3>
                  )}
                  <p className="mt-2.5 text-sm leading-relaxed tracking-wide text-ink/75 sm:text-base">{mentor.bio}</p>
                </div>
              </Panel>
            ))}
          </div>
        </Section>
        </div>

        {/* 第一组：特聘授课教授 */}
        <div className="scroll-mt-28" id="distinguished-professors">
        <Section
          description={`来自海内外知名高校与研究机构的 ${DISTINGUISHED_PROFESSORS.length} 位特聘授课教授（按英文姓氏字母排序）。`}
          title="特聘授课教授 / Distinguished Professors"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DISTINGUISHED_PROFESSORS.map((prof) => (
              <div
                key={prof.nameEn}
                className="rounded-2xl border border-stone/65 bg-canvas-pure p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <p className="font-serif text-lg font-semibold text-ink">{prof.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{prof.title}</p>
              </div>
            ))}
          </div>
        </Section>
        </div>

        {/* 第二组：特邀嘉宾 */}
        <div className="scroll-mt-28" id="distinguished-guests">
        <Section
          description={`曾受邀为文化中国学子授课、对话或交流的 ${DISTINGUISHED_GUESTS.length} 位海内外各界特邀嘉宾。`}
          title="特邀嘉宾 / Distinguished Guests"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DISTINGUISHED_GUESTS.map((guest) => (
              <div
                key={guest.nameEn}
                className="rounded-2xl border border-stone/65 bg-canvas-pure p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <p className="font-serif text-lg font-semibold text-ink">{guest.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{guest.title}</p>
              </div>
            ))}
          </div>
        </Section>
        </div>

        {/* 第三组：特别缅怀 */}
        <div className="scroll-mt-28" id="special-remembrance">
        <Section
          description="深切缅怀曾以学识、德望与热忱滋养文化中国学子的前辈师长。"
          title="特别缅怀 / Special Remembrance"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIAL_REMEMBRANCE.map((person) => {
              const isProfZhou = person.nameEn === "Shengchun Zhou";

              if (isProfZhou) {
                return (
                  <Link
                    key={person.nameEn}
                    className="group flex flex-col justify-between rounded-2xl border border-primary/20 bg-gradient-to-br from-canvas-pure to-[#fbf7f2] p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                    href="/intro/zhou"
                  >
                    <div>
                      <p className="font-serif text-lg font-semibold text-ink transition-colors group-hover:text-primary">
                        {person.name}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink/70">{person.title}</p>
                    </div>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                      <span>进入周老师专栏</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </p>
                  </Link>
                );
              }

              return (
                <div
                  key={person.nameEn}
                  className="rounded-2xl border border-stone/70 bg-gradient-to-br from-canvas-pure to-stone/10 p-5 shadow-sm"
                >
                  <p className="font-serif text-lg font-semibold text-ink">{person.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{person.title}</p>
                </div>
              );
            })}
          </div>
        </Section>
        </div>
      </PageEnter>
    </PageShell>
  );
}
