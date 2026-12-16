"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Bookmark, Check, Eye, EyeOff } from "lucide-react";
import { useApp } from "@/components/providers";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export function WatchlistButton({ contentId }: { contentId: string }) {
  const { user, authReady, authConfigured } = useApp();
  const [saved, setSaved] = useState(false);
  const [watched, setWatched] = useState(false);
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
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
        .select("is_watched")
        .eq("content_id", contentId)
        .maybeSingle();
      if (active) {
        if (loadError) setError(`Could not load your saved status: ${loadError.message}`);
        setSaved(Boolean(data));
        setWatched(Boolean(data?.is_watched));
        setLoading(false);
      }
    }
    void load();
    return () => { active = false; };
  }, [authReady, user, contentId]);

  async function toggleSaved() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase || !user) return;
    setPending(true);
    setError("");
    if (saved) {
      const { error: deleteError } = await supabase.from("watchlist").delete().eq("content_id", contentId);
      if (deleteError) setError(`Could not remove this title: ${deleteError.message}`);
      else {
        setSaved(false);
        setWatched(false);
      }
    } else {
      const { error: insertError } = await supabase.from("watchlist").insert({ content_id: contentId, user_id: user.id });
      if (insertError) setError(`Could not save this title: ${insertError.message}`);
      else setSaved(true);
    }
    setPending(false);
  }

  async function toggleWatched() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase || !user) return;
    setPending(true);
    setError("");
    const { error: updateError } = await supabase
      .from("watchlist")
      .upsert(
        { content_id: contentId, user_id: user.id, is_watched: !watched },
        { onConflict: "user_id,content_id" },
      );
    if (updateError) setError(`Could not update watched status: ${updateError.message}`);
    else {
      setSaved(true);
      setWatched(!watched);
    }
    setPending(false);
  }

  if (!authConfigured) {
    return <p className="notice-inline">Sign-in and saved lists become available when Supabase is configured.</p>;
  }
  if (!authReady || loading) return <p className="notice-inline">Checking your collection…</p>;
  if (!user) {
    return <Link className="button button-primary" href="/sign-in"><Bookmark size={16} /> Sign in to save</Link>;
  }

  return (
    <div className="detail-actions-wrap">
      <div className="detail-actions">
        <button className={`button ${saved ? "button-primary" : "button-outline"}`} onClick={toggleSaved} disabled={pending}>
          {saved ? <Check size={16} /> : <Bookmark size={16} />}
          {saved ? "In your list" : "Add to watchlist"}
        </button>
        {saved && (
          <button className="button button-outline" onClick={toggleWatched} disabled={pending}>
            {watched ? <EyeOff size={16} /> : <Eye size={16} />}
            {watched ? "Mark unwatched" : "Mark watched"}
          </button>
        )}
      </div>
      {error && <p className="form-message form-error" role="alert">{error}</p>}
    </div>
  );
}
