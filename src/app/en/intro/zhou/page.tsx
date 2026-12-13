import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ExternalLink } from "lucide-react";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "In Memory of Prof. Shengchun Zhou",
  description:
    "Honoring Prof. Shengchun Zhou (1947–2023), co-founder and Lifetime Professor Emeritus of the Morningside Cultural China Scholars Program.",
};

export default function EnglishZhouColumnPage() {
  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "About", href: "/en/intro" },
            { label: "Prof. Shengchun Zhou", href: "/en/intro/zhou" },
          ]}
          subtitle="Honoring Prof. Shengchun Zhou — Co-Founder and Lifetime Professor Emeritus of the Morningside Cultural China Scholars Program."
          title="In Memory of Prof. Shengchun Zhou"
        />

        <Section title="Biography">
          <Panel className="border-primary/15 bg-gradient-to-br from-canvas-pure via-canvas-pure to-[#fbf7f2]">
            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
              <div className="md:col-span-1">
                <div className="overflow-hidden rounded-2xl border border-stone/70 bg-stone/15 shadow-sm">
                  <Image
                    alt="Prof. Shengchun Zhou"
                    className="h-auto w-full object-cover"
                    height={800}
                    src="/images/people/zhou/zhou.jpeg"
                    width={800}
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <div className="space-y-4 font-serif text-base leading-8 text-ink/85">
                  <p>
                    Born in Suzhou on August 29, 1947, Prof. Shengchun Zhou earned his PhD in History from Peking University in 1986 before dedicating his scholarly and teaching career to Zhejiang University. Over the decades, he served across the Department of Philosophy, the School of Economics, and the School of Public Affairs, and played a pivotal founding role in both the Research Center for Confucian Entrepreneurs and East Asian Civilization and the Zhejiang University Morningside Cultural China Scholars Program.
                  </p>
                  <p>
                    A prolific historian and classical scholar, Prof. Zhou authored and edited more than ten major works—including critical editions and commentaries on <em>Wu Yue Chunqiu</em>, the <em>Laozi</em>, and the <em>Mencius</em>—alongside over fifty influential academic papers on Song-dynasty economic history, silk-manuscript Daoist texts, historical gazetteers, and Confucian intellectual history.
                  </p>
                  <p>
                    Beyond his scholarship, Prof. Zhou devoted his heart and soul to mentoring young students in the Cultural China fellowship (serving as Faculty Chair from 2008 to 2022). Guiding students to root themselves in Chinese humanistic traditions while engaging the broader world with integrity and vision, his writings, character, and educational ideals continue to inspire generations of Cultural China scholars.
                  </p>
                </div>
              </div>
            </div>
          </Panel>
        </Section>

        <Section description="Memorial archive curated by students, colleagues, and friends (primarily in Chinese)." title="Memorial Archives">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Panel className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink">Collected Papers</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Selected academic papers and classical commentaries by Prof. Shengchun Zhou.
                </p>
              </div>
              <div className="mt-5">
                <Button asChild variant="outline">
                  <Link className="inline-flex items-center gap-1.5" href="https://zhoushengchun.life/docs/papers/" rel="noreferrer" target="_blank">
                    <span>Read Collected Papers (Chinese)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </Panel>

            <Panel className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink">Video & Photographs</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Recorded lectures, dialogues, and cherished moments with Cultural China cohorts.
                </p>
              </div>
              <div className="mt-5">
                <Button asChild variant="outline">
                  <Link className="inline-flex items-center gap-1.5" href="https://zhoushengchun.life/docs/videos/" rel="noreferrer" target="_blank">
                    <span>Watch Lectures & Photos (Chinese)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </Panel>

            <Panel className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink">Remembrances</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Essays and tributes written by alumni, colleagues, and lifelong friends.
                </p>
              </div>
              <div className="mt-5">
                <Button asChild variant="outline">
                  <Link className="inline-flex items-center gap-1.5" href="https://zhoushengchun.life/posts/" rel="noreferrer" target="_blank">
                    <span>Read Alumni Tributes (Chinese)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </Panel>
          </div>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
