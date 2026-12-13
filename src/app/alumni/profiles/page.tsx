import type { Metadata } from "next";

import { AlumniDirectoryClient } from "@/components/alumni/alumni-directory-client";
import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { getCachedAllAlumniDirectory } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "各期学员",
  description: "按届次浏览历届文化中国学员名录。",
};

export const dynamic = "force-static";

export default async function AlumniProfilesPage() {
  const directoryData = await getCachedAllAlumniDirectory("zh");

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "首页", href: "/" },
            { label: "学员风采", href: "/alumni" },
            { label: "各期学员", href: "/alumni/profiles" },
          ]}
          subtitle="按届次浏览历届文化中国学员名录与个人风采。"
          title="各期学员 / Alumni Profiles"
        />

        <Section title="按期数查看 / Browse by Cohort">
          <Panel>
            <AlumniDirectoryClient basePath="/alumni/profiles" data={directoryData} locale="zh" />
          </Panel>
        </Section>
      </PageEnter>
    </PageShell>
  );
}
