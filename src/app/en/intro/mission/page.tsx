import type { Metadata } from "next";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { SITE_STATS } from "@/lib/site-stats";

export const metadata: Metadata = {
  title: "Mission & History",
  description: "The founding origins, core pillars, historical milestones, and global alumni outcomes of the Morningside Cultural China Scholars Program.",
};

const summaryParagraphs = [
  "In an era of rapid technological transformation alongside both dialogue and friction among civilizations, humanity stands in urgent need of deeper mutual understanding, inclusiveness, and constructive engagement. China's renewal and the peaceful progress of the global community require not only domain specialists, but leaders of high moral purpose, broad intellectual vision, civic dedication, and exceptional organizational capacity.",
  "Inspired by the classic opening of The Great Learning—\"The Way of Great Learning lies in manifesting luminous virtue, renewing the people, and resting in the highest good\"—Prof. Tu Weiming of Harvard University and Prof. Zhou Shengchun of Zhejiang University co-founded the Zhejiang University Cultural China Scholars Program in 2008. Led consecutively by Faculty Chairs Prof. Zhou Shengchun (2008–2022) and Prof. Jiang Yuexiang (2022–present), the program is dedicated to cultivating future leaders grounded in Chinese humanistic culture and equipped with a global horizon.",
  "Each year, the program selects approximately 30 outstanding undergraduates across all majors at Zhejiang University. While pursuing their own disciplinary degrees, scholars form an independent interdisciplinary cohort guided by distinguished academics and societal leaders from China and abroad through a two-year core fellowship (one year for senior-year entrants).",
  "Guided by a people-centered philosophy in which broad humanistic cultivation complements specialized training, the fellowship integrates knowing with doing—promoting extensive study, rigorous inquiry, careful reflection, clear discernment, and earnest practice—while offering lifelong mentorship and community support.",
];

const pillars = [
  {
    title: "Humanistic Grounding",
    description:
      "Engaging deeply with Chinese intellectual traditions and cross-cultural dialogue to cultivate moral depth, cultural confidence, and historical awareness.",
  },
  {
    title: "Experiential Learning",
    description:
      "Uniting classical reading seminars, overseas study tours, field inquiry, and public forums into a reflective cycle of Cognition, Experience, Reflection, and Action.",
  },
  {
    title: "Global Mentorship",
    description:
      "Bringing together leading scholars, entrepreneurs, and public figures worldwide to provide sustained, individualized mentorship beyond the classroom.",
  },
];

const stats = [
  { label: "Cohorts Nurtured", value: `${SITE_STATS.cohorts}`, note: SITE_STATS.yearRange },
  { label: "Total Scholars", value: `${SITE_STATS.totalAlumni}`, note: `${SITE_STATS.graduatedAlumni} graduated alumni` },
];

const careerPaths = [
  {
    label: "International Graduate Study",
    value: SITE_STATS.outcomes.overseasStudyRate,
    description: "Harvard, MIT, Stanford, Yale, Oxford, Cambridge, and peer global institutions",
  },
  {
    label: "Domestic Graduate Study",
    value: SITE_STATS.outcomes.domesticStudyRate,
    description: "Peking, Tsinghua, Zhejiang, Fudan, and leading Chinese research universities",
  },
  {
    label: "Entrepreneurship & Leadership",
    value: SITE_STATS.outcomes.careerAndStartupRate,
    description: "Founders, industry executives, scholars, and public-interest leaders",
  },
];

const milestones = [
  {
    year: "2008",
    title: "Program Founded",
    description:
      "Prof. Tu Weiming and Prof. Zhou Shengchun co-founded the Zhejiang University Cultural China Scholars Program and welcomed its inaugural cohort.",
  },
  {
    year: "2012",
    title: "Curricular Framework Established",
    description:
      "Formalized the signature model—30 scholars per cohort, close faculty mentorship, and a two-year interdisciplinary sequence combining seminars and study tours.",
  },
  {
    year: "2022",
    title: "Continuation of Leadership",
    description:
      "Prof. Jiang Yuexiang succeeded as Faculty Chair, continuing to deepen the program's humanistic mission and global scholarly partnerships.",
  },
  {
    year: "Present",
    title: "Enduring Global Impact",
    description: `As of ${SITE_STATS.asOfYear}, ${SITE_STATS.totalAlumni} scholars have joined the fellowship, including Rhodes Scholars, Fulbright Scholars, faculty members, founders, and civic leaders.`,
  },
];

export default function EnglishMissionPage() {
  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "About", href: "/en/intro" },
            { label: "Mission & History", href: "/en/intro/mission" },
          ]}
          subtitle="Founding origins, guiding pillars, and milestones of the Morningside Cultural China Scholars Program."
          title="Mission & History"
        />

        <section className="pb-6">
          <Panel className="border-primary/15 bg-gradient-to-br from-canvas-pure via-canvas-pure to-[#fbf7f2]">
            <div className="mx-auto max-w-4xl space-y-5 border-l-2 border-primary/35 pl-5 font-serif text-base leading-8 text-ink/85 sm:pl-7 sm:text-[1.0625rem]">
              {summaryParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Panel>
        </section>

        <Section
          description="Rooted in humanistic tradition and open to the world, uniting intellectual rigor with lived experience."
          title="Core Pillars"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <Panel key={pillar.title} className="h-full border border-stone/70 bg-canvas-pure/90">
                <h3 className="font-serif text-xl font-semibold text-primary">{pillar.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink/80">{pillar.description}</p>
              </Panel>
            ))}
          </div>
        </Section>

        <Section
          description="Over more than a decade of evolution, bridging classical culture, modern scholarship, and global dialogue."
          title="Historical Milestones"
        >
          <div className="mx-auto max-w-2xl">
            <div className="relative space-y-8">
              <div className="absolute left-8 top-0 h-full w-0.5 bg-stone/60" />
              {milestones.map((milestone) => (
                <div key={milestone.year} className="relative flex items-start gap-6 pl-4">
                  <div className="z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-canvas">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex h-6 items-center">
                      <p className="font-serif text-lg font-semibold leading-none text-ink/90">{milestone.year}</p>
                    </div>
                    <h4 className="mt-1 font-serif text-lg font-semibold text-ink">{milestone.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section
          description="A growing global community of scholars contributing across academia, enterprise, and public service."
          title="Impact Snapshot"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {stats.map((item) => (
              <Panel key={item.label} className="border border-primary/20 bg-primary/5 text-center">
                <p className="text-base font-medium text-ink/80">{item.label}</p>
                <p className="mt-3 font-serif text-3xl font-semibold text-primary">{item.value}</p>
                <p className="mt-2 text-sm text-ink/70">{item.note}</p>
              </Panel>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="mb-6 text-center font-serif text-xl font-semibold text-ink">Alumni Pathways</h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {careerPaths.map((path) => (
                <Panel key={path.label} className="border border-primary/20 bg-primary/5 text-center">
                  <p className="text-base font-medium text-ink/80">{path.label}</p>
                  <p className="mt-3 font-serif text-4xl font-semibold text-primary">{path.value}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{path.description}</p>
                </Panel>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-ink/55">
              Statistics as of {SITE_STATS.asOfYear}; placement percentages are based on graduated alumni.
            </p>
          </div>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
