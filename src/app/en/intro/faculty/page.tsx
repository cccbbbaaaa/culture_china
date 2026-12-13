import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ExternalLink } from "lucide-react";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { FEATURED_MENTORS, MORE_MENTORS_AND_GUESTS } from "@/lib/faculty-data";

export const metadata: Metadata = {
  title: "Faculty & Mentors",
  description: "Distinguished scholars, industry leaders, and international guest speakers teaching and mentoring Cultural China scholars.",
};

export default function EnglishFacultyPage() {
  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "About", href: "/en/intro" },
            { label: "Faculty & Mentors", href: "/en/intro/faculty" },
          ]}
          subtitle="Distinguished scholars and leaders from academia and industry guiding Cultural China fellows."
          title="Faculty & Mentors"
        />

        <Section description="Selected mentor profiles." title="Featured Mentors">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_MENTORS.map((mentor) => {
              const profileUrl = mentor.urlEn ?? mentor.url;
              return (
                <Panel key={mentor.name} className="flex h-full flex-col">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-stone/15">
                    <Image
                      alt={mentor.nameEn}
                      className="h-full w-full object-cover object-top"
                      height={800}
                      src={mentor.img}
                      width={1200}
                    />
                  </div>
                  <div className="mt-4 flex-1">
                    {profileUrl ? (
                      <Link
                        className="group inline-flex items-center gap-2"
                        href={profileUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <h3 className="font-serif text-lg font-semibold text-ink transition-colors group-hover:text-primary">
                          {mentor.nameEn}
                        </h3>
                        <ExternalLink className="h-4 w-4 text-ink/50 transition-colors group-hover:text-primary" />
                      </Link>
                    ) : (
                      <h3 className="font-serif text-lg font-semibold text-ink">{mentor.nameEn}</h3>
                    )}
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/75">{mentor.bioEn}</p>
                  </div>
                </Panel>
              );
            })}
          </div>
        </Section>

        <Section
          description="An expanding roster of international academics and societal leaders who have taught seminars and led dialogues with Cultural China scholars."
          title="More Mentors & Guest Speakers"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MORE_MENTORS_AND_GUESTS.map((guest) => (
              <div
                key={guest.name}
                className="rounded-2xl border border-stone/60 bg-canvas-pure p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="font-serif text-lg font-semibold text-ink">{guest.nameEn}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{guest.titleEn}</p>
              </div>
            ))}
          </div>
        </Section>

        <Panel className="mt-8">
          <p className="text-sm leading-relaxed text-ink/70">
            Additional faculty and guest speaker profiles are continuously updated as new cohorts and seminars unfold.
          </p>
        </Panel>
      </PageEnter>
    </PageShell>
  );
}
