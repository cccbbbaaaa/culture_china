import type { Metadata } from "next";
import Image from "next/image";

import { Mail, MapPin, Phone } from "lucide-react";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { OFFICIAL_CONTACT } from "@/lib/contact-info";
import { SITE_STATS } from "@/lib/site-stats";

export const metadata: Metadata = {
  title: "Selection & Impact",
  description: "How Zhejiang University undergraduates are selected into the Morningside Cultural China Scholars Program, annual fellowship cycle, and global alumni outcomes.",
};

interface TimelineStep {
  title: string;
  description: string;
  period: string;
}

const SELECTION_STEPS: TimelineStep[] = [
  {
    title: "Annual Call for Applications",
    description:
      "Open to undergraduates across all colleges at Zhejiang University; official timelines and application links are announced each spring via our official WeChat channel.",
    period: "March",
  },
  {
    title: "Information Sessions & Application",
    description:
      "Prospective applicants attend program information sessions and submit the official application form following the annual announcement.",
    period: "March – April",
  },
  {
    title: "Selection Interviews",
    description:
      "Interviews are arranged between April and early May; shortlisted candidates are notified by SMS or email.",
    period: "April – Early May",
  },
  {
    title: "Admission & Cohort Induction",
    description:
      "Approximately 30 selected fellows form the new cohort for a two-year core fellowship (one year for senior-year entrants), combining courses, study tours, forums, and mentorship.",
    period: "May – June",
  },
];

export default function EnglishAdmissionsPage() {
  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "Selection & Impact", href: "/en/admissions" },
          ]}
          subtitle="How each cohort is selected, how the fellowship unfolds each year, and where our alumni make their mark worldwide."
          title="Selection & Impact"
        />

        <Section title="Cohort Selection & Global Impact">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Panel className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-xl font-semibold text-primary">Eligibility & Cohort Size</h3>
                <ul className="mt-4 space-y-3 text-base leading-relaxed text-ink/80">
                  <li>
                    · Approximately {SITE_STATS.annualIntakeApprox} undergraduates are selected annually across all disciplines at Zhejiang University (with at least one academic year remaining on campus).
                  </li>
                  <li>
                    · Candidates demonstrate deep interest in Chinese humanistic traditions alongside open-minded engagement with global issues.
                  </li>
                  <li>
                    · Active participation in seminars, forums, and cohort life is central to the fellowship experience.
                  </li>
                </ul>
              </div>
            </Panel>

            <Panel className="flex flex-col justify-between border-primary/15 bg-gradient-to-br from-canvas-pure via-canvas-pure to-[#fbf7f2]">
              <div>
                <h3 className="font-serif text-xl font-semibold text-primary">Alumni Outcomes</h3>
                <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-ink/80">
                  <li>
                    · Since {SITE_STATS.foundedYear} (as of {SITE_STATS.asOfYear}), {SITE_STATS.cohorts} cohorts and {SITE_STATS.totalAlumni} scholars have joined the fellowship, with {SITE_STATS.graduatedAlumni} graduated alumni.
                  </li>
                  <li>
                    · Of the {SITE_STATS.graduatedAlumni} graduated alumni, {SITE_STATS.outcomes.overseasStudyRate} pursued graduate study abroad—including at Harvard, MIT, Stanford, Yale, Oxford, and Cambridge—and {SITE_STATS.outcomes.domesticStudyRate} continued at leading Chinese universities such as Peking, Tsinghua, and Zhejiang.
                  </li>
                  <li>
                    · {SITE_STATS.outcomes.careerAndStartupRate} founded start-ups or entered leadership careers across academia, enterprise, and public service.
                  </li>
                  <li>
                    · Distinguished alumni include Rhodes Scholars, Fulbright Scholars, university faculty, entrepreneurs, and public-interest founders.
                  </li>
                </ul>
              </div>
              <p className="mt-4 text-xs text-ink/55">
                Statistics as of {SITE_STATS.asOfYear}; placement percentages are based on graduated alumni.
              </p>
            </Panel>
          </div>
        </Section>

        <Section description="Typical annual cycle for Zhejiang University undergraduate selection." title="Annual Selection Cycle">
          <div className="mx-auto max-w-2xl">
            <div className="relative space-y-8">
              <div className="absolute left-8 top-0 h-full w-0.5 bg-stone/60" />
              {SELECTION_STEPS.map((step) => (
                <div key={step.title} className="relative flex items-start gap-6 pl-4">
                  <div className="z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-canvas">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex h-6 items-center">
                      <p className="font-serif text-sm font-medium leading-none tracking-wide text-primary/90">
                        {step.period}
                      </p>
                    </div>
                    <h4 className="mt-1 font-serif text-lg font-semibold text-ink">{step.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section title="Contact & Inquiries">
          <Panel className="border-primary/15 bg-gradient-to-r from-canvas-pure via-canvas-pure to-[#fbf7f2]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-stone bg-canvas-pure shadow-sm">
                <Image alt="Official WeChat QR Code" fill sizes="112px" src="/images/branding/wechat_code.jpg" />
              </div>
              <div className="space-y-2.5">
                <p className="font-serif text-lg font-semibold text-ink">
                  Zhejiang University Morningside Cultural China Scholars Program
                </p>
                <div className="space-y-1.5 text-sm text-ink/75">
                  <p className="flex items-center gap-2">
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-primary/75" />
                    <a className="text-primary hover:underline" href={`mailto:${OFFICIAL_CONTACT.email}`}>
                      {OFFICIAL_CONTACT.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-primary/75" />
                    <a className="hover:text-primary" href={OFFICIAL_CONTACT.telHref}>
                      {OFFICIAL_CONTACT.tel}
                    </a>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary/75" />
                    <span>{OFFICIAL_CONTACT.addressEn}</span>
                  </p>
                </div>
              </div>
            </div>
          </Panel>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
