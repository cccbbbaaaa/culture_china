import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ExternalLink } from "lucide-react";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { FEATURED_MENTORS, MORE_MENTORS_AND_GUESTS } from "@/lib/faculty-data";

export const metadata: Metadata = {
  title: "师资嘉宾",
  description: "海内外学界与业界授课导师及历届特邀嘉宾名录。",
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
          subtitle="汇聚海内外学界与业界名师，共同陪伴文化中国学子成长。"
          title="师资嘉宾 / Faculty & Guests"
        />

        <Section
          description="以下为部分授课导师简介，点击姓名可查看更多公开资料。"
          title="导师简介 / Featured Mentors"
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

        <Section
          description="项目持续邀请海内外学界与业界专家担任授课导师及特邀嘉宾，以下为部分历届授课师资名录（持续更新）。"
          title="更多授课导师与嘉宾 / More Mentors & Guest Speakers"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MORE_MENTORS_AND_GUESTS.map((guest) => (
              <div
                key={guest.name}
                className="rounded-2xl border border-stone/60 bg-canvas/pure p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="font-serif text-lg font-semibold text-ink">{guest.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{guest.title}</p>
              </div>
            ))}
          </div>
        </Section>

        <Panel className="mt-8">
          <p className="text-base leading-relaxed text-ink/80">
            更多授课导师与嘉宾资料将持续更新，欢迎在课程教学与特色活动栏目中查阅历次讲座与论坛回顾。
          </p>
        </Panel>
      </PageEnter>
    </PageShell>
  );
}
