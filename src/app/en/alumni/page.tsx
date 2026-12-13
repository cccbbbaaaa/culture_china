import type { Metadata } from "next";

import { AlumniShowcaseClient } from "@/components/alumni/alumni-showcase-client";
import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell } from "@/components/shared/page-shell";
import { getCachedFeaturedAlumniPool, sampleRandomItems } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "Scholars & Alumni",
  description: "Meet scholars and alumni across 17 cohorts of the Morningside Cultural China Scholars Program at Zhejiang University.",
};

export const dynamic = "force-static";

export default async function EnglishAlumniPage() {
  const pool = await getCachedFeaturedAlumniPool("en");
  const initialIds = sampleRandomItems(pool, 6).map((item) => item.id);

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

        <AlumniShowcaseClient
          directoryHref="/en/alumni/profiles"
          initialIds={initialIds}
          locale="en"
          pool={pool}
        />
      </PageEnter>
    </PageShell>
  );
}
