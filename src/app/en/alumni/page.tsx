import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { AlumniCardList } from "@/components/alumni/alumni-card-list";
import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import { getCachedFeaturedAlumniPool, sampleRandomItems } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "Scholars & Alumni",
  description: "Meet scholars and alumni across 17 cohorts of the Morningside Cultural China Scholars Program at Zhejiang University.",
};

export const dynamic = "force-dynamic";

interface EnglishAlumniPageProps {
  searchParams?: {
    refresh?: string;
  };
}

export default async function EnglishAlumniPage({ searchParams }: EnglishAlumniPageProps) {
  void searchParams?.refresh;

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "Scholars", href: "/en/alumni" },
          ]}
          subtitle="Interdisciplinary scholars and alumni from across Zhejiang University, pursuing scholarship, enterprise, and public leadership worldwide."
          title="Scholars & Alumni"
        />

        <Suspense fallback={<LoadingPanel />}>
          <RandomEnglishAlumniGrid />
        </Suspense>
      </PageEnter>
    </PageShell>
  );
}

const RandomEnglishAlumniGrid = async () => {
  const pool = await getCachedFeaturedAlumniPool("en");
  const sampled = sampleRandomItems(pool, 6);

  return (
    <>
      <AlumniCardList locale="en" noPhotoCards={[]} photoCards={sampled} />

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button asChild variant="outline">
          <Link prefetch={false} href={`/en/alumni?refresh=${Date.now()}`}>
            Shuffle Scholars
          </Link>
        </Button>
        <Button asChild>
          <Link prefetch={false} href="/en/alumni/profiles">
            Browse Directory by Cohort
          </Link>
        </Button>
      </div>
    </>
  );
};

const LoadingPanel = () => (
  <Panel className="py-16 text-center text-sm text-ink/60">
    <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-stone border-t-primary" />
    <p className="mt-4">Loading scholar profiles...</p>
  </Panel>
);
