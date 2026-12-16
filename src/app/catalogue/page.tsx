import { CatalogueExplorer, CatalogueIntro } from "@/components/catalogue-explorer";

export default function CataloguePage() {
  return (
    <>
      <CatalogueIntro />
      <div className="page-shell catalogue-page-content"><CatalogueExplorer /></div>
    </>
  );
}
