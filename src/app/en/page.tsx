import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ChevronDown } from "lucide-react";

import { FacultyCarousel } from "@/components/alumni/faculty-carousel";
import { HeroCarousel, type HeroSlide } from "@/components/home/hero-carousel";
import { PageEnter } from "@/components/shared/page-enter";
import { PageShell, Panel, Section } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import { FEATURED_MENTORS } from "@/lib/faculty-data";
import { PROGRAM_PRAISE } from "@/lib/program-praise";
import { SITE_STATS } from "@/lib/site-stats";

export const metadata: Metadata = {
  title: {
    absolute: "Morningside Cultural China Scholars Program | Zhejiang University",
  },
};

const ENGLISH_SLIDES: HeroSlide[] = [
  {
    src: "/images/events/annual/2025-group-photo.webp",
    alt: "2025 Annual Forum & Graduation Ceremony Group Photo",
    title: "2025 Annual Forum & Graduation Ceremony",
    subtitle: "Scholars, mentors, and guest speakers gather at Zhejiang University to examine contemporary public discourse and humanistic values.",
  },
  {
    src: "/images/events/visits/2024-hk1.jpg",
    alt: "2024 Hong Kong & Macao Cultural Study Visit",
    title: "Cross-Regional Cultural Immersion",
    subtitle: "Engaging with leading scholars, cultural institutions, and civic leaders in Hong Kong and Macao.",
  },
  {
    src: "/images/events/course/bao-20251202.jpeg",
    alt: "Intensive Humanities Seminar at Zhejiang University",
    title: "Intensive Seminars & Classical Reading",
    subtitle: "Small-group dialogues bridging Chinese intellectual traditions and global scholarship.",
  },
  {
    src: "/images/events/visits/2023-us2.jpg",
    alt: "Overseas Study Tour in the United States",
    title: "Global Study Tours & Intercultural Dialogue",
    subtitle: "Experiencing world-class universities and cultural dialogues across North America, Europe, and Asia.",
  },
];

const PROGRAM_PILLARS = [
  {
    id: "01",
    title: "Small-Class Mentorship",
    description: `Thirty outstanding undergraduates are selected university-wide each year for a two-year interdisciplinary honors fellowship with lifelong faculty mentorship.`,
  },
  {
    id: "02",
    title: "Lifelong Global Community",
    description: "Through ten interdisciplinary modules, international study visits, annual forums, and civic initiatives, scholars forge enduring intellectual bonds worldwide.",
  },
] as const;

const HIGHLIGHT_CARDS = [
  {
    title: "Mission & Heritage",
    summary: "“Dedicated to serving both China and humanity as a whole.”",
    support: "Cultivating open-minded future leaders guided by high ideals, strong moral values, and a deep sense of social responsibility.",
    cta: "Explore Mission",
    href: "/en/intro/mission",
  },
  {
    title: "Curriculum & Experience",
    summary: "Ten Modules · Nine Practical Programs",
    support: "Combining classical studies, world civilizations, and leadership training with international visits, annual forums, and philanthropic initiatives.",
    cta: "Explore Curriculum",
    href: "/en/curriculum",
  },
  {
    title: "Our Mentors",
    summary: "Distinguished scholars and global leaders from top-ranked institutions.",
    support: "Renowned professors, university presidents, Nobel laureates, and civic leaders offering sustained mentorship across generations.",
    cta: "Meet Our Mentors",
    href: "/en/intro/faculty",
  },
] as const;

export default function EnglishHomePage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="flex min-h-[calc(100svh-6rem)] flex-col">
        <div className="relative flex flex-1 flex-col justify-center bg-gradient-to-r from-primary-dark via-primary to-primary-light text-canvas shadow-inner">
          <PageShell className="py-16 pb-20 sm:py-20 sm:pb-24">
            <PageEnter
              className="w-full"
              initial={{ opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col gap-9 md:pl-6 lg:pl-10">
                <div className="space-y-5 md:w-4/5 lg:w-3/4">
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent-light/95">
                    Morningside Cultural China Scholars Program · Est. {SITE_STATS.foundedYear}
                  </p>
                  <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-[3.5rem]">
                    Rooted in the Humanities,
                    <span className="mt-1 block">Engaging the Contemporary World</span>
                  </h1>
                  <p className="max-w-2xl text-base leading-relaxed text-canvas/90 sm:text-lg">
                    An interdisciplinary undergraduate honors fellowship at Zhejiang University cultivating future global leaders deeply rooted in Chinese civilization.
                  </p>
                </div>

                <div className="flex w-full flex-wrap items-start gap-4">
                  <Button asChild size="lg" variant="secondary">
                    <Link href="/en/intro" prefetch={false}>Explore the Program</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="/en/alumni" prefetch={false}>Meet Our Scholars</Link>
                  </Button>
                </div>
              </div>
            </PageEnter>
          </PageShell>

          <a
            aria-label="Scroll down to explore more"
            className="group absolute bottom-5 left-1/2 inline-flex -translate-x-1/2 flex-col items-center gap-1 text-xs uppercase tracking-[0.22em] text-canvas/70 transition hover:text-canvas"
            href="#en-home-moments"
          >
            <span>Scroll</span>
            <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </div>

        {/* Bottom breathing strip matching top header symmetry */}
        <div aria-hidden="true" className="h-12 shrink-0 bg-canvas sm:h-14 lg:h-16" />
      </section>

      {/* Program Moments Carousel */}
      <div id="en-home-moments" className="scroll-mt-24 bg-gradient-to-b from-canvas via-canvas to-stone/20 pb-10 pt-2">
        <HeroCarousel locale="en" slides={ENGLISH_SLIDES} />
      </div>

      <PageShell className="pt-10">
        <PageEnter>
          {/* Overview + Founders' Message */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Panel className="relative overflow-hidden rounded-[28px] border border-stone bg-gradient-to-b from-canvas-pure to-stone/5 shadow-[0_25px_70px_-50px_rgba(15,23,42,0.35)] transition hover:-translate-y-0.5 hover:shadow-md lg:col-span-2">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[28px] border border-white/30" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(148,136,118,0.09),_transparent_60%)]" />

              <div className="relative z-10">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2 className="font-serif text-3xl font-bold tracking-tight text-ink">Program Overview</h2>
                  <span className="text-xs font-sans uppercase tracking-[0.3em] text-ink/50">Since {SITE_STATS.foundedYear}</span>
                </div>

                <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-ink/85">
                  <p>
                    Launched in {SITE_STATS.foundedYear} at Zhejiang University by Professors Weiming Tu and Shengchun Zhou, the Zhejiang University Morningside Cultural China Scholars Program is an interdisciplinary honors initiative. As of {SITE_STATS.asOfYear}, it has nurtured {SITE_STATS.cohorts} cohorts totaling {SITE_STATS.totalAlumni} scholars.
                  </p>
                  <p>
                    While continuing their studies in their respective majors, selected undergraduates receive intensive humanities and leadership education guided by our three-dimensional ethos—
                    <span className="mx-1 font-serif font-semibold text-primary underline decoration-primary/30 underline-offset-4">
                      Horizon · Empathy · Perspective
                    </span>
                    —uniting classical Chinese values with informed engagement in global affairs.
                  </p>
                </div>

                <div className="mt-8 grid gap-4 border-t border-stone/40 pt-8 sm:grid-cols-2">
                  {PROGRAM_PILLARS.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="group relative flex gap-4 rounded-2xl border border-transparent p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-primary/8 text-primary">
                        <span className="font-serif text-lg font-bold">{pillar.id}</span>
                      </div>
                      <div>
                        <h3 className="font-serif font-semibold text-ink group-hover:text-primary">{pillar.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink/65">{pillar.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Button asChild size="lg" className="px-7 shadow-md shadow-primary/15 transition hover:-translate-y-0.5">
                    <Link href="/en/intro">About the Program</Link>
                  </Button>
                  <Link
                    className="inline-flex items-center text-base font-medium text-primary/85 transition hover:text-primary"
                    href="/en/curriculum"
                  >
                    <span>Curriculum & Experience</span>
                    <span aria-hidden="true" className="ml-2 text-lg">→</span>
                  </Link>
                </div>
              </div>
            </Panel>

            <Panel className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-primary/10 bg-gradient-to-b from-[#fffefd] via-[#fbf7f2] to-[#f7f1ec] shadow-[0_25px_70px_-55px_rgba(150,46,42,0.45)] transition hover:-translate-y-0.5 hover:shadow-md">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(180,117,80,0.12),_transparent_65%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />

              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary/55">Founders&apos; Vision</p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-primary">A Word from the Founders</h3>
                  </div>
                  <div className="relative h-12 w-12 shrink-0">
                    <Image alt="Cultural China Emblem" className="object-contain" fill src="/images/branding/icon.png" unoptimized />
                  </div>
                </div>

                <blockquote className="font-serif text-base leading-relaxed text-ink/90 sm:text-[1.05rem]">
                  <span aria-hidden="true" className="mr-1.5 text-3xl leading-none text-primary/30">“</span>
                  Such an era calls for more than technically skilled professionals. Even more crucial is cultivating young people with a deep{" "}
                  <span className="border-b border-primary/30 pb-0.5 text-primary">sense of social responsibility</span>,{" "}
                  <span className="border-b border-primary/30 pb-0.5 text-primary">historical awareness</span>, and outstanding leadership driven by higher ideals.
                  <span aria-hidden="true" className="ml-1.5 text-3xl leading-none text-primary/30">”</span>
                </blockquote>

                <div className="flex items-center justify-end gap-3">
                  <div className="h-px w-8 bg-primary/30" />
                  <p className="font-serif text-base text-primary">Weiming Tu · Shengchun Zhou</p>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex justify-end border-t border-primary/10 pt-4">
                <Button asChild size="sm" variant="ghost" className="text-ink/70 transition hover:bg-primary/5 hover:text-primary">
                  <Link href="/en/intro/mission">Read Full Mission →</Link>
                </Button>
              </div>
            </Panel>
          </div>

          {/* Highlights */}
          <Section className="mt-8" title="Program Highlights">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {HIGHLIGHT_CARDS.map((card, index) => (
                <Panel
                  key={card.title}
                  className="group relative flex h-full flex-col rounded-[26px] border border-stone bg-canvas-pure p-8 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex flex-1 flex-col gap-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/45">Highlight</p>
                        <h3 className="mt-1 font-serif text-lg font-semibold text-ink">{card.title}</h3>
                      </div>
                      <span className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 font-serif text-sm text-primary/65">
                        {`0${index + 1}`}
                      </span>
                    </div>
                    <p className="font-serif text-sm italic leading-relaxed text-ink/75">{card.summary}</p>
                    <p className="text-sm leading-relaxed text-ink/65">{card.support}</p>
                  </div>
                  <Button
                    asChild
                    className="mt-6 w-full justify-center border-primary/20 text-primary transition group-hover:-translate-y-0.5 group-hover:border-primary group-hover:bg-primary/5 group-hover:text-primary"
                    variant="outline"
                  >
                    <Link href={card.href}>{card.cta}</Link>
                  </Button>
                </Panel>
              ))}
            </div>
          </Section>

          {/* Faculty & Community */}
          <Section title="Mentors & Global Community">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <Panel className="hover:-translate-y-1 hover:shadow-xl lg:col-span-2">
                <h3 className="font-serif text-xl font-semibold text-ink">Our Mentors</h3>
                <p className="mt-2.5 text-base leading-relaxed text-ink/75">
                  Most mentors in the Program are distinguished scholars, university presidents, and leaders recruited from top-ranked institutions around the world.
                </p>

                <FacultyCarousel
                  faculty={FEATURED_MENTORS.map((mentor) => ({
                    name: mentor.nameEn,
                    title: mentor.shortTitleEn,
                    img: mentor.img,
                    url: mentor.urlEn ?? mentor.url,
                  }))}
                  locale="en"
                />

                <div className="mt-8">
                  <Button
                    asChild
                    className="group w-full border-primary/20 text-primary transition hover:-translate-y-0.5 hover:border-primary hover:bg-primary/5 hover:shadow-md sm:w-auto"
                    size="lg"
                    variant="outline"
                  >
                    <Link className="inline-flex items-center gap-2" href="/en/intro/faculty">
                      <span>View Complete Roster</span>
                      <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </Button>
                </div>
              </Panel>

              <Panel className="flex h-full flex-col hover:-translate-y-1 hover:shadow-xl">
                <div className="flex-1">
                  <h3 className="font-serif text-xl font-semibold text-ink">Community in Numbers</h3>
                  <dl className="mt-5 space-y-4">
                    <div className="flex items-baseline justify-between">
                      <dt className="text-sm text-ink/70 sm:text-base">Cohorts Nurtured</dt>
                      <dd className="font-serif text-3xl font-semibold text-primary">{SITE_STATS.cohorts}</dd>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <dt className="text-sm text-ink/70 sm:text-base">Total Scholars</dt>
                      <dd className="font-serif text-3xl font-semibold text-primary">{SITE_STATS.totalAlumni}</dd>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <dt className="text-sm text-ink/70 sm:text-base">Annual Programs</dt>
                      <dd className="font-serif text-3xl font-semibold text-primary">{SITE_STATS.annualEventsLabel}</dd>
                    </div>
                  </dl>
                  <p className="mt-6 text-sm leading-relaxed text-ink/75 sm:text-base">
                    As of {SITE_STATS.asOfYear}, {SITE_STATS.totalAlumni} scholars across {SITE_STATS.cohorts} cohorts have joined the fellowship. Of the {SITE_STATS.graduatedAlumni} alumni who have completed the program, {SITE_STATS.outcomes.overseasStudyRate} pursued graduate study abroad—including at Harvard, MIT, Oxford, Cambridge, Stanford, and Yale—and {SITE_STATS.outcomes.domesticStudyRate} continued at leading universities in mainland China.
                  </p>
                </div>
                <div className="mt-8">
                  <Button
                    asChild
                    className="group w-full border-primary/20 text-primary transition hover:-translate-y-0.5 hover:border-primary hover:bg-primary/5 hover:shadow-md"
                    size="lg"
                    variant="outline"
                  >
                    <Link className="inline-flex items-center gap-2" href="/en/alumni">
                      <span>Meet Our Scholars</span>
                      <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </Button>
                </div>
              </Panel>
            </div>
          </Section>

          {/* Program Praise */}
          <Section
            description="Reflections from university presidents and international leaders who have engaged with Morningside Cultural China Scholars."
            title="Program Praise"
          >
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {PROGRAM_PRAISE.slice(0, 2).map((item) => (
                  <Panel
                    key={item.id}
                    className="relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-primary/12 bg-gradient-to-br from-canvas-pure via-canvas-pure to-[#fbf7f2] p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-8"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-primary/25 via-accent/45 to-transparent"
                    />
                    <blockquote className="font-serif text-base leading-8 text-ink/85 sm:text-[1.0625rem]">
                      <span aria-hidden="true" className="mr-1.5 font-serif text-3xl leading-none text-primary/30">
                        “
                      </span>
                      {item.quoteEn}
                      <span aria-hidden="true" className="ml-1 font-serif text-2xl leading-none text-primary/30">
                        ”
                      </span>
                    </blockquote>
                    <div className="mt-6 border-t border-primary/10 pt-4">
                      <p className="font-serif text-base font-semibold text-primary">{item.authorEn}</p>
                      <p className="mt-1 text-sm text-ink/65">{item.roleEn}</p>
                    </div>
                  </Panel>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {PROGRAM_PRAISE.slice(2).map((item) => (
                  <Panel
                    key={item.id}
                    className="relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-stone/80 bg-canvas-pure p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md"
                  >
                    <blockquote className="font-serif text-base leading-relaxed text-ink/85">
                      <span aria-hidden="true" className="mr-1 font-serif text-2xl leading-none text-primary/30">
                        “
                      </span>
                      {item.quoteEn}
                      <span aria-hidden="true" className="ml-1 font-serif text-2xl leading-none text-primary/30">
                        ”
                      </span>
                    </blockquote>
                    <div className="mt-6 border-t border-stone/60 pt-4">
                      <p className="font-serif text-base font-semibold text-primary">{item.authorEn}</p>
                      <p className="mt-1 text-sm text-ink/65">{item.roleEn}</p>
                    </div>
                  </Panel>
                ))}
              </div>
            </div>
          </Section>
        </PageEnter>
      </PageShell>
    </div>
  );
}
