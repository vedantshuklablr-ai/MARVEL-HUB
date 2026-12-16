import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { catalogue } from "../src/lib/catalog";

config({ path: ".env.local" });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceRoleKey) {
  throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local before seeding.");
}

const supabase = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const rows = catalogue.map((item) => ({
  id: item.id,
  title: item.title,
  original_title: item.originalTitle,
  release_date: item.releaseDate,
  poster_url: item.posterUrl,
  backdrop_url: item.backdropUrl,
  description: item.description,
  studio: item.studio,
  franchise: item.franchise,
  cinematic_universe: item.universe,
  genres: item.genres,
  runtime: item.runtime,
  cast: item.cast,
  director: item.director,
  trailer_url: item.trailerUrl,
  release_order: item.releaseOrder,
  chronological_order: item.chronologicalOrder,
  phase: item.phase,
  status: item.status,
  rating: item.rating,
  rating_source: item.ratingSource,
  content_type: item.contentType,
  source: "Marvel Hub curated starter catalogue",
}));

const { error } = await supabase.from("content").upsert(rows, { onConflict: "id" });
if (error) throw new Error(`Catalogue import failed: ${error.message}`);

console.log(`Imported ${rows.length} catalogue entries into public.content.`);
