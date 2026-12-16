import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clapperboard, Film, Globe2, Star } from "lucide-react";
import { WatchlistButton } from "@/components/watchlist-button";
import { catalogue, formatReleaseDate, getContentById, releaseYear } from "@/lib/catalog";

export function generateStaticParams() {
  return catalogue.map((item) => ({ slug: item.id }));
}

export default async function TitlePage({ params }: PageProps<"/movies/[slug]">) {
  const { slug } = await params;
  const item = getContentById(slug);
  if (!item) notFound();

  const related = catalogue
    .filter((entry) => entry.id !== item.id && entry.franchise === item.franchise)
    .slice(0, 4);

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero-glow" />
        <div className="page-shell detail-hero-inner">
          <Link className="back-link" href="/catalogue"><ArrowLeft size={15} /> Back to archive</Link>
          <div className="detail-title-block">
            <div className="detail-kicker"><span>{item.universe}</span><i />{item.contentType.replaceAll("_", " ")}</div>
            <h1>{item.title}</h1>
            <p className="detail-subtitle">{item.franchise} <span>·</span> {releaseYear(item) ?? "Date TBA"}</p>
            <div className="detail-hero-actions"><WatchlistButton contentId={item.id} /></div>
          </div>
          <div className={`detail-poster poster-${tone(item.universe)}`}><span className="poster-stamp">{item.studio}</span><span className="poster-art-note">Poster artwork<br />not available</span><span className="poster-title">{item.title}</span><span className="poster-bottom">MARVEL HUB / {releaseYear(item)}</span></div>
          <span className="detail-hero-index">ARCHIVE ENTRY / {String(item.releaseOrder).padStart(3, "0")}</span>
        </div>
      </section>
      <section className="page-shell detail-body">
        <div className="detail-main">
          <div className="detail-section">
            <span className="section-index">01 / OVERVIEW</span>
            <h2>About this title</h2>
            <p className="detail-description">{item.description ?? "A verified synopsis has not yet been added to this archive entry."}</p>
          </div>
          <div className="detail-facts">
            <Fact icon={<CalendarDays size={16} />} label="Release date" value={formatReleaseDate(item.releaseDate)} />
            <Fact icon={<Clapperboard size={16} />} label="Studio" value={item.studio || "Unknown"} />
            <Fact icon={<Globe2 size={16} />} label="Universe" value={item.universe || "Unknown"} />
            <Fact icon={<Film size={16} />} label="Content type" value={item.contentType.replaceAll("_", " ")} />
            <Fact icon={<Star size={16} />} label="Rating" value={item.rating === null ? "Not yet rated" : `${item.rating.toFixed(1)}${item.ratingSource ? ` · ${item.ratingSource}` : ""}`} />
            <Fact icon={<Clapperboard size={16} />} label="Runtime" value={item.runtime ? `${item.runtime} min` : "Not available"} />
          </div>
          <div className="detail-section detail-credits">
            <span className="section-index">02 / CREDITS</span>
            <h2>People behind the story</h2>
            <div className="credits-row"><span>Director</span><strong>{item.director ?? "Not available"}</strong></div>
            <div className="credits-row"><span>Cast</span><strong>{item.cast.length ? item.cast.join(", ") : "Not available"}</strong></div>
          </div>
          {item.trailerUrl && <a className="button button-outline" href={item.trailerUrl} target="_blank" rel="noreferrer">Watch trailer <ArrowUpRight size={15} /></a>}
        </div>
        <aside className="detail-aside">
          <span className="section-index">ARCHIVE NOTES</span>
          <h3>One entry.<br /><em>One universe.</em></h3>
          <p>Marvel Hub keeps separate adaptations and continuities clearly labeled. This title is listed under {item.universe}.</p>
          {item.phase && <div className="aside-stat"><span>MCU PHASE</span><strong>{item.phase}</strong></div>}
          <div className="aside-stat"><span>FRANCHISE</span><strong>{item.franchise}</strong></div>
          <div className="aside-stat"><span>RELEASE ORDER</span><strong>#{String(item.releaseOrder).padStart(3, "0")}</strong></div>
        </aside>
      </section>
      {related.length > 0 && (
        <section className="page-shell detail-related">
          <div className="section-heading"><div><span className="section-index">03 / KEEP EXPLORING</span><h2>More from {item.franchise}.</h2></div><Link className="text-link" href="/catalogue">Full archive <ArrowUpRight size={15} /></Link></div>
          <div className="related-grid">
            {related.map((entry) => <Link className="related-card" href={`/movies/${entry.id}`} key={entry.id}><span>{releaseYear(entry)}</span><strong>{entry.title}</strong><ArrowUpRight size={14} /></Link>)}
          </div>
        </section>
      )}
    </>
  );
}

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return <div className="fact-card"><span className="fact-icon">{icon}</span><span>{label}</span><strong>{value}</strong></div>;
}

function tone(universe: string) {
  if (universe.includes("Fox")) return "blue";
  if (universe.includes("Sony")) return "violet";
  if (universe.includes("Spider-Verse")) return "gold";
  if (universe.includes("Television")) return "green";
  if (universe.includes("Other")) return "silver";
  return "red";
}
