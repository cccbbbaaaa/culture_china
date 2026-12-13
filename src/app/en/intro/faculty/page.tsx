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
  title: "Our Mentors",
  description:
    "Distinguished professors, international guests, and remembered mentors of the Zhejiang University Morningside Cultural China Scholars Program.",
};

export default function EnglishFacultyPage() {
  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "About", href: "/en/intro" },
            { label: "Our Mentors", href: "/en/intro/faculty" },
          ]}
          subtitle="Most mentors in the Program are distinguished scholars, university presidents, and leaders recruited from top-ranked institutions around the world."
          title="Our Mentors"
        />

        {/* Quick Section Anchors */}
        <nav aria-label="Mentor categories" className="mb-2 flex flex-wrap gap-2.5">
          {[
            { href: "#featured-mentors", label: `Featured Mentors (${FEATURED_MENTORS.length})` },
            { href: "#distinguished-professors", label: `Distinguished Professors (${DISTINGUISHED_PROFESSORS.length})` },
            { href: "#distinguished-guests", label: `Distinguished Guests (${DISTINGUISHED_GUESTS.length})` },
            { href: "#special-remembrance", label: `Special Remembrance (${SPECIAL_REMEMBRANCE.length})` },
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

        {/* Featured Mentors with Portraits */}
        <div className="scroll-mt-28" id="featured-mentors">
        <Section
          description="Selected profiles of founding and core mentors. Click a name to view public biographical references."
          title="Featured Mentors"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_MENTORS.map((mentor) => {
              const profileUrl = mentor.urlEn ?? mentor.url;
              return (
                <Panel key={mentor.nameEn} className="flex h-full flex-col">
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
        </div>

        {/* Group 1: Distinguished Professors */}
        <div className="scroll-mt-28" id="distinguished-professors">
        <Section
          description={`${DISTINGUISHED_PROFESSORS.length} distinguished professors from leading universities and academies worldwide who have taught and mentored Cultural China scholars.`}
          title="Distinguished Professors"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DISTINGUISHED_PROFESSORS.map((prof) => (
              <div
                key={prof.nameEn}
                className="rounded-2xl border border-stone/65 bg-canvas-pure p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <p className="font-serif text-lg font-semibold text-ink">{prof.nameEn}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{prof.titleEn}</p>
              </div>
            ))}
          </div>
        </Section>
        </div>

        {/* Group 2: Distinguished Guests */}
        <div className="scroll-mt-28" id="distinguished-guests">
        <Section
          description={`${DISTINGUISHED_GUESTS.length} eminent university presidents, Nobel laureates, statesmen, and global leaders who have engaged with Cultural China fellows.`}
          title="Distinguished Guests"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DISTINGUISHED_GUESTS.map((guest) => (
              <div
                key={guest.nameEn}
                className="rounded-2xl border border-stone/65 bg-canvas-pure p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <p className="font-serif text-lg font-semibold text-ink">{guest.nameEn}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{guest.titleEn}</p>
              </div>
            ))}
          </div>
        </Section>
        </div>

        {/* Group 3: Special Remembrance */}
        <div className="scroll-mt-28" id="special-remembrance">
        <Section
          description="Remembering with deep gratitude the mentors and elders whose wisdom and generosity illuminated generations of Cultural China scholars."
          title="Special Remembrance"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIAL_REMEMBRANCE.map((person) => {
              const isProfZhou = person.nameEn === "Shengchun Zhou";

              if (isProfZhou) {
                return (
                  <Link
                    key={person.nameEn}
                    className="group flex flex-col justify-between rounded-2xl border border-primary/20 bg-gradient-to-br from-canvas-pure to-[#fbf7f2] p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                    href="/en/intro/zhou"
                  >
                    <div>
                      <p className="font-serif text-lg font-semibold text-ink transition-colors group-hover:text-primary">
                        {person.nameEn}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink/70">{person.titleEn}</p>
                    </div>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                      <span>Read Tribute to Prof. Zhou</span>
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
                  <p className="font-serif text-lg font-semibold text-ink">{person.nameEn}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{person.titleEn}</p>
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
