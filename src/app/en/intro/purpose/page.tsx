import type { Metadata } from "next";
import Image from "next/image";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { SITE_STATS } from "@/lib/site-stats";

export const metadata: Metadata = {
  title: "Philosophy & Purpose",
  description: "The educational philosophy, three-dimensional framework, and four-stage learning journey of the Morningside Cultural China Scholars Program.",
};

export default function EnglishPurposePage() {
  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "About", href: "/en/intro" },
            { label: "Philosophy & Purpose", href: "/en/intro/purpose" },
          ]}
          subtitle="Cultivating intellectual depth, cultural empathy, and independent perspective across disciplines."
          title="Philosophy & Purpose"
        />

        {/* Editorial Purpose Statement */}
        <section className="mb-4">
          <div className="relative overflow-hidden rounded-[28px] border border-primary/15 bg-[radial-gradient(circle_at_top_left,rgba(150,46,42,0.08),transparent_48%),radial-gradient(circle_at_bottom_right,rgba(226,186,62,0.12),transparent_45%),linear-gradient(135deg,#ffffff_0%,#fbf7f1_100%)] px-6 py-8 shadow-[0_12px_36px_-24px_rgba(150,46,42,0.22)] sm:px-10 sm:py-11">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-primary/30 via-accent/60 to-transparent" />
            <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="border-l-[3px] border-primary pl-5 sm:pl-6">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary/65">Program Purpose</p>
                <p className="mt-3 max-w-3xl font-serif text-xl font-medium leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">
                  The Morningside Cultural China Scholars Program is dedicated to cultivating future leaders grounded in the spirit of Chinese culture and prepared to engage with the wider world.
                </p>
              </div>
              <span
                aria-hidden="true"
                className="hidden shrink-0 select-none text-[11px] font-semibold uppercase tracking-[0.3em] text-primary/35 md:inline-flex"
              >
                Horizon · Empathy · Perspective
              </span>
            </div>
          </div>
        </section>

        {/* Core Philosophy */}
        <Section title="Core Philosophy">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Panel className="relative overflow-hidden rounded-[28px] border border-stone bg-gradient-to-b from-canvas-pure to-stone/5 shadow-[0_25px_70px_-50px_rgba(15,23,42,0.35)] transition hover:-translate-y-0.5 hover:shadow-md lg:col-span-2">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[28px] border border-white/30" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(148,136,118,0.09),_transparent_60%)]" />

              <div className="relative z-10 space-y-5">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2 className="font-serif text-3xl font-bold tracking-tight text-ink">Educational Philosophy</h2>
                  <span className="text-xs font-sans uppercase tracking-[0.3em] text-ink/50">Humanistic Cultivation</span>
                </div>

                <div className="space-y-4 text-base leading-relaxed text-ink/85">
                  <p className="font-serif text-lg italic text-primary sm:text-xl">
                    &ldquo;To ordain conscience for Heaven and Earth, to secure life and fortune for the people, to continue lost teachings for past sages, and to establish peace for all future generations.&rdquo;
                  </p>
                  <p>
                    Structured around the pedagogical arc of{" "}
                    <span className="font-serif font-semibold text-primary underline decoration-primary/30 underline-offset-4">
                      Cognition · Experience · Reflection · Action
                    </span>
                    , Cultural China invites leading scholars and practitioners from China and abroad to mentor students across interdisciplinary seminars, field visits, and civic initiatives.
                  </p>
                  <p>
                    From classical Chinese political thought to contemporary international relations, from the spiritual world of Su Shi to comparative civilizational studies, scholars move freely between timeless texts and urgent modern questions.
                  </p>
                  <p>
                    Whether debating beside West Lake or conversing with mentors across continents, this lively community embodies an enduring spirit of open inquiry, mutual illumination, and moral purpose.
                  </p>
                </div>
              </div>
            </Panel>

            <Panel className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-primary/10 bg-gradient-to-b from-[#fffefd] via-[#fbf7f2] to-[#f7f1ec] shadow-[0_25px_70px_-55px_rgba(150,46,42,0.45)] transition hover:-translate-y-0.5 hover:shadow-md">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(180,117,80,0.12),_transparent_65%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />

              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary/55">Core Motto</p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-primary">Three Dimensions</h3>
                  </div>
                  <div className="relative h-12 w-12 shrink-0">
                    <Image alt="Cultural China Emblem" className="object-contain" fill src="/images/branding/icon.png" unoptimized />
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="font-serif text-lg leading-relaxed text-ink/85">
                    Horizon · Empathy · Perspective — cultivating cultural confidence and critical clarity within a globalized world.
                  </p>
                  <div className="space-y-2 border-t border-primary/10 pt-4 text-sm text-ink/70">
                    <p>· Study extensively · Inquire prudently · Reflect carefully · Distinguish clearly · Practice earnestly</p>
                    <p>· Combine knowing with acting · Apply knowledge to society</p>
                    <p>· {SITE_STATS.cohorts} Cohorts · {SITE_STATS.totalAlumni} Scholars · Lifelong Guidance</p>
                  </div>
                </div>
              </div>
            </Panel>
          </div>
        </Section>

        {/* Learning Journey */}
        <Section description="From intensive seminars to global field engagement, four interconnected stages of growth." title="The Learning Journey">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                id: "01",
                title: "Cognition",
                body: "Classical reading seminars, faculty lectures, and interdisciplinary inquiry that establish deep intellectual and historical foundations.",
              },
              {
                id: "02",
                title: "Experience",
                body: "Domestic and international study tours, cultural immersion, and field visits that ground theoretical learning in lived reality.",
              },
              {
                id: "03",
                title: "Reflection",
                body: "Mentor workshops, reflective writing, and peer dialogues that sharpen independent judgment across multiple perspectives.",
              },
              {
                id: "04",
                title: "Action",
                body: "Student-led forums, public-interest initiatives, and cross-disciplinary collaborations translating ideas into meaningful impact.",
              },
            ].map((item) => (
              <Panel
                key={item.id}
                className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-stone/60 bg-gradient-to-br from-canvas-pure to-white/70 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:bg-white hover:shadow-md"
              >
                <div className="relative z-10 flex flex-1 flex-col gap-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/45">Stage {item.id}</p>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-primary">{item.title}</h3>
                    </div>
                    <span className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 font-serif text-sm text-primary/65">
                      {item.id}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink/75">{item.body}</p>
                </div>
              </Panel>
            ))}
          </div>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
