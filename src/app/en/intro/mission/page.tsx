import type { Metadata } from "next";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { SITE_STATS } from "@/lib/site-stats";

export const metadata: Metadata = {
  title: "Mission & History",
  description:
    "The founding origins, mission, historical milestones, and global alumni outcomes of the Zhejiang University Morningside Cultural China Scholars Program.",
};

const summaryParagraphs = [
  "Epochal economic and social transformations accelerated by rapid technological innovation marked the arrival of the 21st century, where people around the world began to engage and connect on an increasingly globalized stage. In this context, China’s peaceful revitalization—pursuing its own unique path while embracing harmony with the broader world—has become a defining milestone of this new era.",
  "Such an era calls for more than technically skilled professionals in emerging fields. Even more crucial is the cultivation of young people who are open-minded, guided by high ideals, and grounded in strong moral values. What we need are individuals with a deep sense of social responsibility, prepared to confront the challenges of the present while remaining mindful of their obligations to history. At the same time, it is essential to cultivate talented young people with outstanding leadership and management skills: practical and experienced, yet consistently driven by higher ideals.",
  "With these goals in mind, and with the aim of fostering well-rounded and intellectually educated individuals committed to deepening their understanding, broadening their experience, cultivating self-reflection, and upholding integrity, we established the Zhejiang University Morningside Cultural China Scholars Program in 2008. Dedicated to serving both China and humanity as a whole, the program aims to inspire and cultivate future global leaders who are deeply rooted in Chinese civilization while possessing a broad and informed perspective on global issues.",
  "The Morningside Cultural China Scholars Program is an educational initiative launched by Professors Weiming Tu and Shengchun Zhou, and led consecutively by Faculty Chairs Prof. Shengchun Zhou (2008–2022) and Prof. Yuexiang Jiang (2022–present). Each year, thirty outstanding undergraduates from Zhejiang University are selected to participate. While continuing their studies in their respective majors, these students receive additional interdisciplinary education delivered by distinguished scholars and professionals from around the world over a one- to two-year fellowship, accompanied by lifelong mentorship.",
];

const pillars = [
  {
    title: "Classical Studies & Global Perspective",
    description:
      "Focusing on classical studies and Chinese humanistic values while broadening students’ horizons and cultivating an informed global perspective.",
  },
  {
    title: "Knowing & Acting Together",
    description:
      "Guided by the classical ethos—study extensively, inquire prudently, reflect carefully, distinguish clearly, and practice earnestly—to apply knowledge to society.",
  },
  {
    title: "Small Class & Lifelong Mentorship",
    description:
      "Thirty selected fellows per cohort learn directly from distinguished scholars and global leaders, receiving individualized guidance throughout life.",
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
    description: "Overseas universities including Harvard, MIT, Oxford, Cambridge, Stanford, and Yale",
  },
  {
    label: "Domestic Graduate Study",
    value: SITE_STATS.outcomes.domesticStudyRate,
    description: "Leading institutions in mainland China including Tsinghua, Peking, Zhejiang, Fudan, and CAS",
  },
  {
    label: "Start-ups & Leadership Careers",
    value: SITE_STATS.outcomes.careerAndStartupRate,
    description: "Entrepreneurs, senior executives, university faculty, and public-interest leaders",
  },
];

const milestones = [
  {
    year: "2008",
    title: "Program Founded",
    description:
      "Professors Weiming Tu and Shengchun Zhou co-founded the Zhejiang University Cultural China Scholars Program and welcomed its inaugural cohort.",
  },
  {
    year: "2012",
    title: "Ten-Module Curriculum Established",
    description:
      "Formalized the signature model—30 scholars per cohort, close faculty mentorship, ten interdisciplinary modules, and international study visits.",
  },
  {
    year: "2022",
    title: "Continuation of Leadership",
    description:
      "Prof. Yuexiang Jiang succeeded as Faculty Chair, continuing to deepen the program’s humanistic mission and international scholarly partnerships.",
  },
  {
    year: "Present",
    title: "Enduring Global Impact",
    description: `As of ${SITE_STATS.asOfYear}, ${SITE_STATS.totalAlumni} scholars across ${SITE_STATS.cohorts} cohorts have joined the fellowship, including Rhodes Scholars, Fulbright Scholars, university faculty, entrepreneurs, and public-interest leaders.`,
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
          subtitle="Founding origins, guiding mission, and milestones of the Zhejiang University Morningside Cultural China Scholars Program."
          title="The Program and Its Mission"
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
              Statistics as of {SITE_STATS.asOfYear}; placement percentages are calculated among the {SITE_STATS.graduatedAlumni} graduated alumni. Across cohorts, alumni also include Rhodes Scholars, Fulbright Scholars, university faculty, and founders of public-benefit organizations.
            </p>
          </div>

          <div className="mt-10">
            <h3 className="mb-2 text-center font-serif text-xl font-semibold text-ink">Academic Disciplines</h3>
            <p className="mb-6 text-center text-sm text-ink/65">
              Each cohort maintains a balanced composition in gender and academic background—spanning science, technology, agriculture, and medicine (STAM) alongside the arts, humanities, and social sciences.
            </p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {SITE_STATS.disciplines.map((item) => (
                <Panel key={item.key} className="border border-stone/80 bg-canvas-pure text-center">
                  <p className="text-sm font-medium text-ink/75">{item.labelEn}</p>
                  <p className="mt-2 font-serif text-3xl font-semibold text-primary">{item.rate}</p>
                </Panel>
              ))}
            </div>
          </div>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
