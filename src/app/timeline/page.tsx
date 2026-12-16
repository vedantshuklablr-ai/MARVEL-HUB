import { CatalogueExplorer, CatalogueIntro } from "@/components/catalogue-explorer";

export default function TimelinePage() {
  return (
    <>
      <CatalogueIntro eyebrow="The release timeline" title="Every story has its moment." copy="Follow release dates within each universe. In-universe chronology is only available when independently verified." />
      <div className="page-shell catalogue-page-content"><CatalogueExplorer initialView="timeline" /></div>
    </>
  );
}
