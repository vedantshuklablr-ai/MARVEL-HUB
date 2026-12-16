"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Bookmark, Eye, Film } from "lucide-react";
import { useApp } from "@/components/providers";
import { catalogue } from "@/lib/catalog";
import { getSupabaseBrowserClient } from "@/lib/supabase";

type SavedItem = { content_id: string; is_watched: boolean };

export default function WatchlistPage() {
  const { user, authReady, authConfigured } = useApp();
  const [items, setItems] = useState<SavedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      if (!authReady || !user) {
        if (active) setLoading(false);
        return;
      }
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        if (active) setLoading(false);
        return;
      }
      const { data, error: loadError } = await supabase
        .from("watchlist")
        .select("content_id,is_watched")
        .order("created_at", { ascending: false });
      if (!active) return;
      if (loadError) setError(`Your list could not be loaded: ${loadError.message}`);
      else setItems(data ?? []);
      setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [authReady, user]);

  if (!authReady || loading) {
    return <section className="page-shell standard-page"><div className="page-heading"><span className="section-index">YOUR COLLECTION</span><h1>Your list.</h1></div><p className="notice-inline">Loading your saved titles…</p></section>;
  }

  if (!authConfigured) {
    return (
      <section className="page-shell standard-page">
        <div className="page-heading"><span className="section-index">YOUR COLLECTION</span><h1>Your list.</h1></div>
        <div className="notice notice-info"><Bookmark size={18} /><span>Personal collections become available when Supabase is configured. Your watchlist will be stored securely per account.</span></div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="page-shell standard-page">
        <div className="page-heading"><span className="section-index">YOUR COLLECTION</span><h1>Your list.</h1><p>Your watchlist belongs to you. Sign in to save titles across devices.</p></div>
        <Link className="button button-primary" href="/sign-in">Sign in to continue <ArrowUpRight size={16} /></Link>
      </section>
    );
  }

  const savedTitles = items
    .map((item) => ({ ...item, title: catalogue.find((entry) => entry.id === item.content_id) }))
    .filter((item) => item.title);

  return (
    <section className="page-shell standard-page">
      <div className="page-heading">
        <span className="section-index">YOUR COLLECTION / {user.email}</span>
        <h1>Your list.</h1>
        <p>Every story you’re saving for later, all in one place.</p>
        <div className="collection-stats"><span><Bookmark size={15} /> {savedTitles.length} saved</span><span><Eye size={15} /> {savedTitles.filter((item) => item.is_watched).length} watched</span></div>
      </div>
      {error && <p className="form-message form-error" role="alert">{error}</p>}
      {savedTitles.length ? (
        <div className="watchlist-grid">
          {savedTitles.map(({ title, is_watched }) => title && (
            <Link href={`/movies/${title.id}`} className="watchlist-item" key={title.id}>
              <span className="watchlist-initial"><Film size={20} /></span>
              <span><strong>{title.title}</strong><small>{title.franchise} · {title.releaseDate?.slice(0, 4) ?? "Date TBA"}</small></span>
              {is_watched && <span className="watched-tag">WATCHED</span>}
              <ArrowUpRight size={15} />
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-state"><Bookmark size={25} /><h3>Your watchlist is a blank slate.</h3><p>Explore the archive and save titles you want to revisit.</p><Link className="button button-primary" href="/catalogue">Explore titles <ArrowUpRight size={15} /></Link></div>
      )}
    </section>
  );
}
