"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  ArrowDownWideNarrow,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Grid2X2,
  List,
  Rows3,
  Search,
  SlidersHorizontal,
  Timer,
} from "lucide-react";
import {
  catalogue,
  formatReleaseDate,
  franchises,
  releaseYear,
  studios,
  universes,
  type ContentItem,
} from "@/lib/catalog";

type ViewMode = "grid" | "rows" | "list" | "timeline";
type SortMode = "release-new" | "release-old" | "title" | "rating";

const viewOptions: { id: ViewMode; label: string; Icon: typeof Grid2X2 }[] = [
  { id: "grid", label: "Grid", Icon: Grid2X2 },
  { id: "rows", label: "Rows", Icon: Rows3 },
  { id: "list", label: "List", Icon: List },
  { id: "timeline", label: "Timeline", Icon: Timer },
];

export function CatalogueExplorer({
  type = "all",
  initialView = "grid",
}: {
  type?: "all" | "movies" | "tv";
  initialView?: ViewMode;
}) {
  const [query, setQuery] = useState("");
  const [universe, setUniverse] = useState("all");
  const [studio, setStudio] = useState("all");
  const [franchise, setFranchise] = useState("all");
  const [decade, setDecade] = useState("all");
  const [contentType, setContentType] = useState("all");
  const [sort, setSort] = useState<SortMode>("release-new");
  const [view, setView] = useState<ViewMode>(initialView);
  const [chronological, setChronological] = useState(false);

  const items = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return catalogue
      .filter((item) => {
        const isMovie = item.contentType === "theatrical_movie" || item.contentType === "tv_movie";
        const year = releaseYear(item);
        const searchable = [
          item.title,
          item.originalTitle,
          item.franchise,
          item.studio,
          item.universe,
          item.director,
          item.releaseDate,
          releaseYear(item)?.toString(),
          ...item.genres,
          ...item.cast,
        ].filter(Boolean).join(" ").toLowerCase();
        return (
          (!normalizedQuery || searchable.includes(normalizedQuery)) &&
          (type === "all" || (type === "movies" ? isMovie : !isMovie)) &&
          (universe === "all" || item.universe === universe) &&
          (studio === "all" || item.studio === studio) &&
          (franchise === "all" || item.franchise === franchise) &&
          (contentType === "all" || item.contentType === contentType) &&
          (decade === "all" || (year !== null && `${Math.floor(year / 10) * 10}s` === decade))
        );
      })
      .sort((a, b) => {
        if (sort === "title") return a.title.localeCompare(b.title);
        if (sort === "rating") return (b.rating ?? -1) - (a.rating ?? -1);
        const aDate = a.releaseDate ?? "";
        const bDate = b.releaseDate ?? "";
        return sort === "release-old" ? aDate.localeCompare(bDate) : bDate.localeCompare(aDate);
      });
  }, [query, universe, studio, franchise, decade, contentType, sort, type]);

  const clearFilters = () => {
    setQuery("");
    setUniverse("all");
    setStudio("all");
    setFranchise("all");
    setDecade("all");
    setContentType("all");
    setSort("release-new");
  };
  const hasFilters = query || universe !== "all" || studio !== "all" || franchise !== "all" || decade !== "all" || contentType !== "all";

  return (
    <section className="catalogue-section">
      <div className="catalogue-tools">
        <label className="search-field">
          <Search size={17} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles, studios, universes…"
            aria-label="Search catalogue"
            list="catalogue-suggestions"
          />
          <datalist id="catalogue-suggestions">
            {[...new Set(catalogue.flatMap((item) => [item.title, item.franchise, item.studio]))].map((suggestion) => <option key={suggestion} value={suggestion} />)}
          </datalist>
        </label>
        <div className="sort-field">
          <ArrowDownWideNarrow size={16} />
          <select aria-label="Sort titles" value={sort} onChange={(event) => setSort(event.target.value as SortMode)}>
            <option value="release-new">Newest first</option>
            <option value="release-old">Release order</option>
            <option value="title">A to Z</option>
            <option value="rating">Rating (unrated last)</option>
          </select>
        </div>
      </div>

      <div className="filter-toolbar">
        <div className="filter-label"><SlidersHorizontal size={15} /> Refine</div>
        <label className="filter-select">
          <span className="sr-only">Universe</span>
          <select value={universe} onChange={(event) => setUniverse(event.target.value)}>
            <option value="all">All universes</option>
            {universes.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="filter-select">
          <span className="sr-only">Studio</span>
          <select value={studio} onChange={(event) => setStudio(event.target.value)}>
            <option value="all">All studios</option>
            {studios.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="filter-select">
          <span className="sr-only">Franchise</span>
          <select value={franchise} onChange={(event) => setFranchise(event.target.value)}>
            <option value="all">All franchises</option>
            {franchises.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="filter-select">
          <span className="sr-only">Decade</span>
          <select value={decade} onChange={(event) => setDecade(event.target.value)}>
            <option value="all">All decades</option>
            {["1980s", "1990s", "2000s", "2010s", "2020s"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="filter-select">
          <span className="sr-only">Content type</span>
          <select value={contentType} onChange={(event) => setContentType(event.target.value)}>
            <option value="all">All content types</option>
            <option value="theatrical_movie">Theatrical films</option>
            <option value="tv_movie">TV movies</option>
            <option value="tv_series">TV series</option>
            <option value="special">Specials</option>
          </select>
        </label>
        {hasFilters && <button className="text-button clear-filters" onClick={clearFilters}>Clear all</button>}
      </div>

      <div className="results-bar">
        <p><strong>{items.length}</strong> titles <span>in the archive</span></p>
        <div className="view-switcher" role="group" aria-label="Catalogue view">
          {viewOptions.map(({ id, label, Icon }) => (
            <button
              key={id}
              aria-label={`${label} view`}
              aria-pressed={view === id}
              className={view === id ? "view-button is-active" : "view-button"}
              onClick={() => setView(id)}
            >
              <Icon size={16} /><span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {items.length ? (
        <>
          {view === "grid" && <div className="title-grid">{items.map((item) => <TitleCard item={item} key={item.id} />)}</div>}
          {view === "rows" && <FranchiseRows items={items} />}
          {view === "list" && <TitleList items={items} />}
          {view === "timeline" && (
            <TimelineView
              items={items}
              chronological={chronological}
              onToggle={() => setChronological((value) => !value)}
            />
          )}
        </>
      ) : (
        <div className="empty-state">
          <Search size={25} />
          <h3>No titles found</h3>
          <p>Try a different search or clear your filters to explore the full archive.</p>
          <button className="button button-outline" onClick={clearFilters}>Clear filters</button>
        </div>
      )}
    </section>
  );
}

function TitleCard({ item }: { item: ContentItem }) {
  const tone = universeTone(item.universe);
  return (
    <article className="title-card">
      <Link className={`poster poster-${tone}`} href={`/movies/${item.id}`} aria-label={`View ${item.title}`}>
        <span className="poster-stamp">{item.studio}</span>
        <span className="poster-art-note">Poster artwork<br />not available</span>
        <span className="poster-title">{item.title}</span>
        <span className="poster-bottom">{releaseYear(item) ?? "TBA"} <i /> {item.contentType.replaceAll("_", " ")}</span>
        <span className="poster-open"><ArrowUpRight size={15} /></span>
      </Link>
      <div className="card-meta">
        <div>
          <Link href={`/movies/${item.id}`} className="card-title">{item.title}</Link>
          <p>{item.franchise} <span>·</span> {releaseYear(item) ?? "TBA"}</p>
        </div>
        <span className="card-rating">{item.rating === null ? "NR" : item.rating.toFixed(1)}</span>
      </div>
    </article>
  );
}

function TitleList({ items }: { items: ContentItem[] }) {
  return (
    <div className="table-wrap">
      <table className="title-table">
        <thead><tr><th>#</th><th>Title</th><th>Release</th><th>Studio</th><th>Universe</th><th>Rating</th></tr></thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={item.id}>
              <td className="table-index">{String(index + 1).padStart(2, "0")}</td>
              <td><Link className="table-title" href={`/movies/${item.id}`}>{item.title}</Link><small>{item.franchise}</small></td>
              <td>{formatReleaseDate(item.releaseDate)}</td>
              <td>{item.studio}</td>
              <td><span className="universe-pill">{item.universe}</span></td>
              <td>{item.rating === null ? "Not yet rated" : item.rating.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FranchiseRows({ items }: { items: ContentItem[] }) {
  const groups = [...new Set(items.map((item) => item.franchise))];
  return (
    <div className="franchise-rows">
      {groups.map((group) => {
        const groupItems = items.filter((item) => item.franchise === group);
        return (
          <FranchiseRow key={group} title={group} items={groupItems} />
        );
      })}
    </div>
  );
}

function FranchiseRow({ title, items }: { title: string; items: ContentItem[] }) {
  const rowRef = useRef<HTMLDivElement>(null);
  return (
    <section className="franchise-row">
      <div className="row-heading">
        <div><p className="eyebrow">{items[0]?.universe}</p><h3>{title}</h3></div>
        <div className="row-controls">
          <button className="icon-button" aria-label={`Scroll ${title} left`} onClick={() => rowRef.current?.scrollBy({ left: -500, behavior: "smooth" })}><ChevronLeft size={17} /></button>
          <button className="icon-button" aria-label={`Scroll ${title} right`} onClick={() => rowRef.current?.scrollBy({ left: 500, behavior: "smooth" })}><ChevronRight size={17} /></button>
        </div>
      </div>
      <div className="row-track" ref={rowRef}>
        {items.map((item) => <TitleCard key={item.id} item={item} />)}
      </div>
    </section>
  );
}

function TimelineView({
  items,
  chronological,
  onToggle,
}: {
  items: ContentItem[];
  chronological: boolean;
  onToggle: () => void;
}) {
  const groups = [...new Set(items.map((item) => item.universe))];
  return (
    <div className="timeline">
      <div className="timeline-controls">
        <p>{chronological ? "In-universe chronology is only shown where verified." : "Showing titles in verified release-date order."}</p>
        <button className="button button-outline button-small" onClick={onToggle}>
          <CalendarDays size={14} /> {chronological ? "Release order" : "Chronological order"}
        </button>
      </div>
      {groups.map((group) => {
        const groupItems = items
          .filter((item) => item.universe === group)
          .sort((a, b) => (a.releaseDate ?? "").localeCompare(b.releaseDate ?? ""));
        return (
          <section className="timeline-universe" key={group}>
            <div className="timeline-universe-heading"><span className={`universe-marker marker-${universeTone(group)}`} /><h3>{group}</h3><span>{groupItems.length} titles</span></div>
            <div className="timeline-items">
              {groupItems.map((item) => (
                <article className="timeline-item" key={item.id}>
                  <span className="timeline-year">{releaseYear(item) ?? "TBA"}</span>
                  <span className="timeline-dot" />
                  <div className="timeline-content">
                    <Link href={`/movies/${item.id}`}>{item.title}<ArrowUpRight size={13} /></Link>
                    <p>{item.phase ? `${item.phase} · ` : ""}{item.studio} · {item.franchise}</p>
                  </div>
                  {item.chronologicalOrder === null && chronological && <span className="unverified-note">chronology unverified</span>}
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function universeTone(universe: string) {
  if (universe.includes("Fox")) return "blue";
  if (universe.includes("Sony")) return "violet";
  if (universe.includes("Spider-Verse")) return "gold";
  if (universe.includes("Television")) return "green";
  if (universe.includes("Other")) return "silver";
  return "red";
}

export function CatalogueIntro({
  eyebrow = "The Marvel archive",
  title = "The stories. The worlds. The order.",
  copy = "One place to explore the films and series spanning Marvel’s many cinematic universes.",
}: {
  eyebrow?: string;
  title?: string;
  copy?: string;
}) {
  return (
    <section className="catalogue-hero">
      <div className="catalogue-hero-glow" />
      <div className="page-shell catalogue-hero-content">
        <div className="breadcrumb"><Clapperboard size={14} /> / DISCOVER</div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
    </section>
  );
}
