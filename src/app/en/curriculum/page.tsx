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
  title: "Curriculum & Experience",
  description:
    "Ten interdisciplinary modules (eight compulsory modules and two lecture series) and nine practical experience programs of the Zhejiang University Morningside Cultural China Scholars Program.",
};

const humanitiesModules = COMPULSORY_MODULES.filter((item) => item.pillar === "humanities");
const leadershipModules = COMPULSORY_MODULES.filter((item) => item.pillar === "leadership");

export default function EnglishCurriculumPage() {
  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "Curriculum & Experience", href: "/en/curriculum" },
          ]}
          subtitle="An interdisciplinary two-year curriculum uniting Chinese classical studies, world civilizations, leadership training, and global practical experience."
          title="Curriculum & Experience"
        />

        {/* Quick Section Anchors */}
        <nav aria-label="Curriculum sections" className="mb-5 flex flex-wrap gap-2.5">
          {[
            { href: "#compulsory-modules", label: `Compulsory Modules (${COMPULSORY_MODULES.length})` },
            { href: "#lecture-series", label: `Lecture Series (${SERIAL_LECTURES.length})` },
            { href: "#practical-experience", label: `Practical Experience (${PRACTICAL_EXPERIENCES.length})` },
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

        {/* Editorial Summary Card */}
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
                  The Program comprises ten modules including eight compulsory ones and two series of lectures. Scholars complete all modules within two years alongside their undergraduate majors.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
                  Guided by the ethos of “study extensively, inquire prudently, reflect carefully, distinguish clearly, and practice earnestly,” the curriculum combines knowing with acting and applies humanistic inquiry to contemporary society.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3 lg:flex-col">
                <Button asChild>
                  <Link href="/en/intro/faculty">
                    Meet Our Mentors
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/en/alumni">Meet Our Scholars</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Eight Compulsory Modules */}
        <div className="scroll-mt-28" id="compulsory-modules">
        <Section
          description="Eight core modules bridging Chinese intellectual traditions, comparative civilizations, leadership practice, and social inquiry."
          title="Compulsory Modules"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Panel className="border-primary/15 bg-gradient-to-b from-canvas-pure to-[#fbf7f2]">
              <div className="flex items-center gap-3 border-b border-primary/10 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary/60">
                    Modules 01 – 04
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-ink">Humanities & Civilizations</h3>
                </div>
              </div>

              <div className="mt-5 divide-y divide-stone/50">
                {humanitiesModules.map((mod) => (
                  <div key={mod.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/5 font-serif text-sm font-semibold text-primary">
                      {mod.id}
                    </span>
                    <div>
                      <h4 className="font-serif text-base font-semibold text-ink sm:text-lg">{mod.titleEn}</h4>
                      {mod.detailEn ? (
                        <p className="mt-2 text-sm leading-relaxed text-ink/75">{mod.detailEn}</p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel className="border-stone/80 bg-canvas-pure">
              <div className="flex items-center gap-3 border-b border-stone/60 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink/8 text-ink">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ink/50">
                    Modules 05 – 08
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-ink">Leadership & Social Analysis</h3>
                </div>
              </div>

              <div className="mt-5 divide-y divide-stone/50">
                {leadershipModules.map((mod) => (
                  <div key={mod.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone bg-canvas font-serif text-sm font-semibold text-ink/80">
                      {mod.id}
                    </span>
                    <div>
                      <h4 className="font-serif text-base font-semibold text-ink sm:text-lg">{mod.titleEn}</h4>
                      {mod.detailEn ? (
                        <p className="mt-2 text-sm leading-relaxed text-ink/75">{mod.detailEn}</p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </Section>
        </div>

        {/* Two Lecture Series */}
        <div className="scroll-mt-28" id="lecture-series">
        <Section
          description="Two complementary lecture series broadening scholars’ cultural refinement and global perspective."
          title="Lecture Series"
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
                  <h3 className="font-serif text-lg font-semibold text-ink">{lecture.titleEn}</h3>
                  {lecture.detailEn ? (
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{lecture.detailEn}</p>
                  ) : null}
                </div>
              </Panel>
            ))}
          </div>
        </Section>
        </div>

        {/* Nine Practical Experiences */}
        <div className="scroll-mt-28" id="practical-experience">
        <Section
          description="Beyond the classroom, nine signature practical initiatives cultivate cross-cultural understanding, civic stewardship, and lifelong peer community."
          title="Practical Experience"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICAL_EXPERIENCES.map((item, index) => (
              <Panel
                key={item.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-stone/75 bg-canvas-pure p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-lg font-semibold text-ink">{item.titleEn}</h3>
                    <span className="shrink-0 rounded-full border border-primary/15 bg-primary/5 px-2.5 py-0.5 font-serif text-xs text-primary/70">
                      {`0${index + 1}`}
                    </span>
                  </div>
                  {item.highlightEn ? (
                    <p className="mt-3 font-serif text-sm italic text-primary">{item.highlightEn}</p>
                  ) : null}
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">{item.descriptionEn}</p>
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
