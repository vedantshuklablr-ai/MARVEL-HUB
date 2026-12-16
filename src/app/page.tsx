import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  Clapperboard,
  Orbit,
  Search,
  Shield,
} from "lucide-react";
import { CatalogueExplorer } from "@/components/catalogue-explorer";
import { getContentById, releaseYear } from "@/lib/catalog";

const universes = [
  { title: "Marvel Studios", note: "The MCU, from the first Iron Man to the Multiverse Saga.", code: "01", mark: "M", tone: "red", href: "/catalogue" },
  { title: "Fox Marvel", note: "Mutants, mercenaries, and a different kind of family.", code: "02", mark: "X", tone: "blue", href: "/catalogue" },
  { title: "Sony Pictures", note: "A web of Spider-Man stories across live action and animation.", code: "03", mark: "SP", tone: "violet", href: "/catalogue" },
  { title: "Marvel Television", note: "Series that take the stories further, episode by episode.", code: "04", mark: "TV", tone: "green", href: "/tv" },
];

export default function Home() {
  const startingPoint = getContentById("iron-man-2008");
  if (!startingPoint) throw new Error("The featured archive title is missing.");
  return (
    <>
      <section className="home-hero">
        <div className="hero-art">
          <div className="hero-feature-card">
            <div className="hero-feature-top">
              <span className="section-index">A PLACE TO START</span>
              <span className="hero-feature-number">THEATRICAL / {releaseYear(startingPoint)}</span>
            </div>
            <div className="hero-feature-main">
              <span className="hero-feature-rule" />
              <p>THE MARVEL CINEMATIC UNIVERSE</p>
              <h2>{startingPoint.title}</h2>
              {startingPoint && <span>{startingPoint.studio} <i /> {releaseYear(startingPoint)}</span>}
            </div>
            {startingPoint && (
              <Link className="hero-feature-link" href={`/movies/${startingPoint.id}`}>
                Open title <ArrowUpRight size={15} />
              </Link>
            )}
          </div>
        </div>
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> Explore the Marvel multiverse</div>
          <h1>Stories across<br /><em>many worlds.</em></h1>
          <p>Explore Marvel on screen, from the first theatrical adaptations to the latest series. One archive, with every universe kept in its place.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/catalogue">Explore the archive <ArrowUpRight size={16} /></Link>
            <Link className="button button-quiet" href="/timeline"><Orbit size={16} /> View timeline</Link>
          </div>
          <div className="hero-footnote">
            <span className="hero-footnote-line" />
            <span>Independent. Multiversal. Made for fans.</span>
          </div>
        </div>
      </section>

      <section className="home-intro page-shell">
        <div className="home-intro-heading">
          <span className="section-index">01 / THE ARCHIVE</span>
          <h2>More than one<br /><em>world to explore.</em></h2>
        </div>
        <div className="home-intro-copy">
          <p>Marvel stories have crossed studios, styles, and universes for decades. Marvel Hub keeps those worlds distinct—and brings them together in one thoughtfully curated guide.</p>
          <Link className="text-link" href="/catalogue">Browse every title <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="universe-section">
        <div className="page-shell">
          <div className="section-heading">
            <div><span className="section-index">02 / CHOOSE YOUR WORLD</span><h2>Stories without borders.</h2></div>
            <Link className="text-link" href="/catalogue">All universes <ArrowRight size={15} /></Link>
          </div>
          <div className="universe-grid">
            {universes.map((item) => (
              <Link className={`universe-card universe-${item.tone}`} href={item.href} key={item.code}>
                <span className="universe-card-code">{item.code} / MARVEL HUB</span>
                <span className="universe-card-mark">{item.mark}</span>
                <div><h3>{item.title}</h3><p>{item.note}</p></div>
                <span className="universe-card-arrow"><ArrowUpRight size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="recent-section page-shell">
        <div className="section-heading">
          <div><span className="section-index">03 / IN THE ARCHIVE</span><h2>Across the decades.</h2></div>
          <p className="section-aside">A growing guide to Marvel on screen.<br />Unrated titles are marked clearly.</p>
        </div>
        <CatalogueExplorer />
      </section>

      <section className="home-timeline">
        <div className="page-shell home-timeline-inner">
          <div className="timeline-pictogram"><Atom size={44} strokeWidth={1} /><span /></div>
          <div>
            <span className="section-index">04 / FIND YOUR ORDER</span>
            <h2>Where does your<br /><em>story begin?</em></h2>
            <p>Trace release dates across distinct continuities, from the earliest adaptations to the latest chapters in the archive.</p>
            <Link className="button button-outline" href="/timeline">Explore the timelines <ArrowRight size={16} /></Link>
          </div>
          <div className="timeline-decoration"><Shield size={110} strokeWidth={0.45} /></div>
        </div>
      </section>

      <section className="home-note page-shell">
        <div className="note-icon"><Clapperboard size={17} /></div>
        <div><h3>Independent fan project</h3><p>Marvel Hub is unofficial and not affiliated with Marvel or its parent companies. Catalogue metadata and artwork are provided by TMDB where configured.</p></div>
        <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer" className="note-link">About TMDB <ArrowUpRight size={13} /></a>
      </section>

      <section className="home-cta page-shell">
        <Search size={20} />
        <div><span className="section-index">YOUR NEXT WATCH STARTS HERE</span><h2>Find the thread that connects it all.</h2></div>
        <Link className="button button-primary" href="/catalogue">Open the archive <ArrowUpRight size={16} /></Link>
      </section>
    </>
  );
}
