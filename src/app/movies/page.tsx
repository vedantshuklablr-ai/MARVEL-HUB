import { CatalogueExplorer, CatalogueIntro } from "@/components/catalogue-explorer";

export default function MoviesPage() {
  return (
    <>
      <CatalogueIntro eyebrow="The film archive" title="Marvel on the big screen." copy="Theatrical films across studios, franchises, and universes—kept in their own continuity." />
      <div className="page-shell catalogue-page-content"><CatalogueExplorer type="movies" /></div>
    </>
  );
}
