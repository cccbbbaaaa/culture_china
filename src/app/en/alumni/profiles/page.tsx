import type { Metadata } from "next";

import { AlumniDirectoryClient } from "@/components/alumni/alumni-directory-client";
import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { getCachedAllAlumniDirectory } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "Cohort Directory",
  description: "Browse scholars and alumni across all 17 cohorts of the Morningside Cultural China Scholars Program.",
};

export const dynamic = "force-static";

export default async function EnglishAlumniProfilesPage() {
  const directoryData = await getCachedAllAlumniDirectory("en");

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/en" },
            { label: "Scholars", href: "/en/alumni" },
            { label: "Cohort Directory", href: "/en/alumni/profiles" },
          ]}
          subtitle="Browse scholars and alumni with English biographies across cohorts."
          title="Cohort Directory"
        />

        <Section title="Browse by Cohort">
          <Panel>
            <AlumniDirectoryClient basePath="/en/alumni/profiles" data={directoryData} locale="en" />
          </Panel>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
