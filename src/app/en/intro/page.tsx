import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import { SITE_STATS } from "@/lib/site-stats";

export const metadata: Metadata = {
  title: "About the Program",
  description: "Overview of the Morningside Cultural China Scholars Program at Zhejiang University—its mission, philosophy, mentorship, and global impact.",
};

export default function EnglishIntroPage() {
  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "About", href: "/en/intro" },
          ]}
          subtitle="A non-credit, interdisciplinary undergraduate honors fellowship at Zhejiang University cultivating future leaders grounded in Chinese culture and prepared to engage with the wider world."
          title="About the Program"
        />

        <Section title="Overview">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Panel className="flex flex-col justify-between border-primary/15 bg-gradient-to-br from-canvas-pure via-canvas-pure to-[#fbf7f2] lg:col-span-2">
              <div className="space-y-4 text-base leading-relaxed text-ink/85">
                <p className="font-serif text-lg text-ink sm:text-xl">
                  Founded in {SITE_STATS.foundedYear} at Zhejiang University, the Morningside Cultural China Scholars Program brings together exceptional undergraduates from across all academic disciplines.
                </p>
                <p className="text-sm leading-relaxed text-ink/70 sm:text-base">
                  Operating outside conventional credit requirements, the fellowship combines intensive humanities seminars, classical reading circles, international study tours, civic engagement, and close faculty mentorship—guiding young thinkers to engage deeply with both Chinese civilization and global affairs.
                </p>
              </div>
              <p className="mt-5 border-t border-stone/60 pt-4 text-sm text-ink/60">
                Supported by the Morningside Foundation and hosted at Zhejiang University in Hangzhou, China.
              </p>
            </Panel>

            <Panel className="flex flex-col justify-between border-primary/15 bg-[radial-gradient(circle_at_top_right,rgba(150,46,42,0.08),transparent_60%),linear-gradient(180deg,#ffffff_0%,#faf5ee_100%)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/65">At a Glance</p>
                <dl className="mt-5 space-y-3.5">
                  <div className="flex items-baseline justify-between border-b border-primary/10 pb-2.5">
                    <dt className="text-sm text-ink/70">Cohorts</dt>
                    <dd className="font-serif text-2xl font-semibold text-primary">{SITE_STATS.cohorts}</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-primary/10 pb-2.5">
                    <dt className="text-sm text-ink/70">Total Scholars</dt>
                    <dd className="font-serif text-2xl font-semibold text-primary">{SITE_STATS.totalAlumni}</dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="text-sm text-ink/70">Graduated Alumni</dt>
                    <dd className="font-serif text-2xl font-semibold text-primary">{SITE_STATS.graduatedAlumni}</dd>
                  </div>
                </dl>
              </div>
              <p className="mt-5 text-xs text-ink/55">Data as of {SITE_STATS.asOfYear}</p>
            </Panel>
          </div>
        </Section>

        <Section title="Core Principles">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Panel>
              <h3 className="font-serif text-lg font-semibold text-ink">Mission</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
                Inspired by Song Neo-Confucian thinker Zhang Zai—to ordain conscience for Heaven and Earth, and to nurture future leaders of moral vision and civic commitment.
              </p>
            </Panel>
            <Panel>
              <h3 className="font-serif text-lg font-semibold text-ink">Horizon · Empathy · Perspective</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
                Broadening global vision, deepening cultural empathy, and cultivating independent critical judgment through a four-stage path: Cognition → Experience → Reflection → Action.
              </p>
            </Panel>
            <Panel>
              <h3 className="font-serif text-lg font-semibold text-ink">Mentorship & Community</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
                Distinguished scholars, entrepreneurs, and civic leaders worldwide provide long-term mentorship, sustaining a lifelong “Cultural China” alumni community.
              </p>
            </Panel>
          </div>
        </Section>

        <Section description="Explore our founding history, curriculum, educational philosophy, and mentor roster." title="Explore Further">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Panel className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink">Mission & History</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Founding origins, key milestones since {SITE_STATS.foundedYear}, and alumni outcomes.
                </p>
              </div>
              <div className="mt-5">
                <Button asChild className="border-primary/25 text-primary hover:border-primary hover:bg-primary/5" variant="outline">
                  <Link href="/en/intro/mission">Mission & History →</Link>
                </Button>
              </div>
            </Panel>

            <Panel className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink">Philosophy & Purpose</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Our humanistic framework and four-stage learning journey.
                </p>
              </div>
              <div className="mt-5">
                <Button asChild className="border-primary/25 text-primary hover:border-primary hover:bg-primary/5" variant="outline">
                  <Link href="/en/intro/purpose">Philosophy →</Link>
                </Button>
              </div>
            </Panel>

            <Panel className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink">Curriculum & Experience</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Ten interdisciplinary modules and nine signature practical programs.
                </p>
              </div>
              <div className="mt-5">
                <Button asChild className="border-primary/25 text-primary hover:border-primary hover:bg-primary/5" variant="outline">
                  <Link href="/en/curriculum">Curriculum →</Link>
                </Button>
              </div>
            </Panel>

            <Panel className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink">Our Mentors</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Distinguished professors, international guests, and remembered elders.
                </p>
              </div>
              <div className="mt-5">
                <Button asChild className="border-primary/25 text-primary hover:border-primary hover:bg-primary/5" variant="outline">
                  <Link href="/en/intro/faculty">Mentor Roster →</Link>
                </Button>
              </div>
            </Panel>
          </div>
        </Section>

        <Section title="Program Structure & Outcomes">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Panel>
              <h3 className="font-serif text-lg font-semibold text-ink">Selection & Training</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink/75 sm:text-base">
                <li>· Approximately {SITE_STATS.annualIntakeApprox} undergraduates selected annually across all disciplines into an independent cohort.</li>
                <li>· Signature components: Classical Reading Seminars, Annual Forum, Domestic & International Study Tours, Civic Initiatives, and Faculty Mentorship.</li>
                <li>· Pedagogical arc: Cognition — Experience — Reflection — Action, emphasizing the unity of knowledge and practice.</li>
              </ul>
            </Panel>
            <Panel>
              <h3 className="font-serif text-lg font-semibold text-ink">Alumni Impact</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink/75 sm:text-base">
                <li>
                  · As of {SITE_STATS.asOfYear}, {SITE_STATS.cohorts} cohorts and {SITE_STATS.totalAlumni} scholars have been trained ({SITE_STATS.graduatedAlumni} graduated alumni).
                </li>
                <li>
                  · Of the {SITE_STATS.graduatedAlumni} graduated alumni, {SITE_STATS.outcomes.overseasStudyRate} pursued graduate study abroad—including at Harvard, MIT, Oxford, Cambridge, Stanford, and Yale—{SITE_STATS.outcomes.domesticStudyRate} continued at leading Chinese universities such as Peking, Tsinghua, Zhejiang, and Fudan, and {SITE_STATS.outcomes.careerAndStartupRate} founded start-ups or entered leadership careers.
                </li>
                <li>· Alumni include Rhodes Scholars, Fulbright Scholars, university faculty, entrepreneurs, and public-interest leaders.</li>
              </ul>
              <p className="mt-4 text-xs text-ink/55">
                Statistics as of {SITE_STATS.asOfYear}; career and graduate placement percentages are based on graduated alumni.
              </p>
            </Panel>
          </div>
        </Section>

        <Section title="Tribute & Legacy">
          <Link
            className="group flex items-center justify-between rounded-2xl border border-stone bg-canvas-pure p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            href="/en/intro/zhou"
          >
            <div>
              <h3 className="font-serif text-lg font-semibold text-ink transition-colors group-hover:text-primary">
                In Memory of Prof. Shengchun Zhou (1947–2023)
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                Honoring the co-founder and longtime Faculty Chair whose scholarship, devotion, and mentorship shaped generations of Cultural China scholars.
              </p>
            </div>
            <ArrowRight className="ml-4 h-5 w-5 shrink-0 text-ink/45 transition group-hover:translate-x-1 group-hover:text-primary" />
          </Link>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
