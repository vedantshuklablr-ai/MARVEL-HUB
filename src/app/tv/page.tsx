import { CatalogueExplorer, CatalogueIntro } from "@/components/catalogue-explorer";

export default function TvPage() {
  return (
    <>
      <CatalogueIntro eyebrow="The series archive" title="Stories that keep unfolding." copy="Marvel television from distinct studios and continuities, from long-running series to limited runs." />
      <div className="page-shell catalogue-page-content"><CatalogueExplorer type="tv" /></div>
    </>
  );
}
