export type ContentType =
  | "theatrical_movie"
  | "tv_movie"
  | "tv_series"
  | "special";

export type ContentStatus =
  | "released"
  | "announced"
  | "upcoming"
  | "in_production";

export type Universe =
  | "Marvel Cinematic Universe"
  | "Fox X-Men Universe"
  | "Fox Marvel Universe"
  | "Sony Spider-Man Universe"
  | "Spider-Verse"
  | "Marvel Television"
  | "Other Marvel Adaptations";

export type ContentItem = {
  id: string;
  title: string;
  originalTitle: string | null;
  releaseDate: string | null;
  posterUrl: string | null;
  backdropUrl: string | null;
  description: string | null;
  studio: string;
  franchise: string;
  universe: Universe;
  genres: string[];
  runtime: number | null;
  cast: string[];
  director: string | null;
  trailerUrl: string | null;
  releaseOrder: number;
  chronologicalOrder: number | null;
  phase: string | null;
  status: ContentStatus;
  rating: number | null;
  ratingSource: string | null;
  contentType: ContentType;
};

function movie(
  id: string,
  title: string,
  releaseDate: string,
  studio: string,
  franchise: string,
  universe: Universe,
  phase: string | null = null,
): ContentItem {
  return {
    id,
    title,
    originalTitle: null,
    releaseDate,
    posterUrl: null,
    backdropUrl: null,
    description: null,
    studio,
    franchise,
    universe,
    genres: [],
    runtime: null,
    cast: [],
    director: null,
    trailerUrl: null,
    releaseOrder: 0,
    chronologicalOrder: null,
    phase,
    status: "released",
    rating: null,
    ratingSource: null,
    contentType: "theatrical_movie",
  };
}

function series(
  id: string,
  title: string,
  releaseDate: string,
  studio: string,
  franchise: string,
  universe: Universe,
): ContentItem {
  return {
    ...movie(id, title, releaseDate, studio, franchise, universe),
    contentType: "tv_series",
  };
}

const entries: ContentItem[] = [
  movie("howard-the-duck-1986", "Howard the Duck", "1986-08-01", "Lucasfilm", "Howard the Duck", "Other Marvel Adaptations"),
  movie("blade-1998", "Blade", "1998-08-21", "New Line Cinema", "Blade", "Other Marvel Adaptations"),
  movie("x-men-2000", "X-Men", "2000-07-14", "20th Century Fox", "X-Men", "Fox X-Men Universe"),
  movie("blade-ii-2002", "Blade II", "2002-03-22", "New Line Cinema", "Blade", "Other Marvel Adaptations"),
  movie("spider-man-2002", "Spider-Man", "2002-05-03", "Sony Pictures", "Spider-Man", "Sony Spider-Man Universe"),
  movie("daredevil-2003", "Daredevil", "2003-02-14", "20th Century Fox", "Daredevil", "Other Marvel Adaptations"),
  movie("x2-2003", "X2", "2003-05-02", "20th Century Fox", "X-Men", "Fox X-Men Universe"),
  movie("punisher-2004", "The Punisher", "2004-04-16", "Lionsgate", "Punisher", "Other Marvel Adaptations"),
  movie("spider-man-2-2004", "Spider-Man 2", "2004-06-30", "Sony Pictures", "Spider-Man", "Sony Spider-Man Universe"),
  movie("blade-trinity-2004", "Blade: Trinity", "2004-12-08", "New Line Cinema", "Blade", "Other Marvel Adaptations"),
  movie("elektra-2005", "Elektra", "2005-01-14", "20th Century Fox", "Daredevil", "Other Marvel Adaptations"),
  movie("fantastic-four-2005", "Fantastic Four", "2005-07-08", "20th Century Fox", "Fantastic Four", "Fox Marvel Universe"),
  movie("x-men-last-stand-2006", "X-Men: The Last Stand", "2006-05-26", "20th Century Fox", "X-Men", "Fox X-Men Universe"),
  movie("ghost-rider-2007", "Ghost Rider", "2007-02-16", "Columbia Pictures", "Ghost Rider", "Other Marvel Adaptations"),
  movie("spider-man-3-2007", "Spider-Man 3", "2007-05-04", "Sony Pictures", "Spider-Man", "Sony Spider-Man Universe"),
  movie("fantastic-four-rise-2007", "Fantastic Four: Rise of the Silver Surfer", "2007-06-15", "20th Century Fox", "Fantastic Four", "Fox Marvel Universe"),
  movie("iron-man-2008", "Iron Man", "2008-05-02", "Marvel Studios", "Iron Man", "Marvel Cinematic Universe", "Phase One"),
  movie("incredible-hulk-2008", "The Incredible Hulk", "2008-06-13", "Marvel Studios", "Hulk", "Marvel Cinematic Universe", "Phase One"),
  movie("punisher-war-zone-2008", "Punisher: War Zone", "2008-12-05", "Lionsgate", "Punisher", "Other Marvel Adaptations"),
  movie("wolverine-origins-2009", "X-Men Origins: Wolverine", "2009-05-01", "20th Century Fox", "Wolverine", "Fox X-Men Universe"),
  movie("iron-man-2-2010", "Iron Man 2", "2010-05-07", "Marvel Studios", "Iron Man", "Marvel Cinematic Universe", "Phase One"),
  movie("thor-2011", "Thor", "2011-05-06", "Marvel Studios", "Thor", "Marvel Cinematic Universe", "Phase One"),
  movie("x-men-first-class-2011", "X-Men: First Class", "2011-06-03", "20th Century Fox", "X-Men", "Fox X-Men Universe"),
  movie("captain-america-first-avenger-2011", "Captain America: The First Avenger", "2011-07-22", "Marvel Studios", "Captain America", "Marvel Cinematic Universe", "Phase One"),
  movie("ghost-rider-spirit-2012", "Ghost Rider: Spirit of Vengeance", "2012-02-17", "Columbia Pictures", "Ghost Rider", "Other Marvel Adaptations"),
  movie("avengers-2012", "The Avengers", "2012-05-04", "Marvel Studios", "Avengers", "Marvel Cinematic Universe", "Phase One"),
  movie("amazing-spider-man-2012", "The Amazing Spider-Man", "2012-07-03", "Sony Pictures", "The Amazing Spider-Man", "Sony Spider-Man Universe"),
  movie("iron-man-3-2013", "Iron Man 3", "2013-05-03", "Marvel Studios", "Iron Man", "Marvel Cinematic Universe", "Phase Two"),
  movie("wolverine-2013", "The Wolverine", "2013-07-26", "20th Century Fox", "Wolverine", "Fox X-Men Universe"),
  movie("thor-dark-world-2013", "Thor: The Dark World", "2013-11-08", "Marvel Studios", "Thor", "Marvel Cinematic Universe", "Phase Two"),
  movie("amazing-spider-man-2-2014", "The Amazing Spider-Man 2", "2014-05-02", "Sony Pictures", "The Amazing Spider-Man", "Sony Spider-Man Universe"),
  movie("captain-america-winter-soldier-2014", "Captain America: The Winter Soldier", "2014-04-04", "Marvel Studios", "Captain America", "Marvel Cinematic Universe", "Phase Two"),
  movie("x-men-days-future-past-2014", "X-Men: Days of Future Past", "2014-05-23", "20th Century Fox", "X-Men", "Fox X-Men Universe"),
  movie("guardians-galaxy-2014", "Guardians of the Galaxy", "2014-08-01", "Marvel Studios", "Guardians of the Galaxy", "Marvel Cinematic Universe", "Phase Two"),
  movie("avengers-age-ultron-2015", "Avengers: Age of Ultron", "2015-05-01", "Marvel Studios", "Avengers", "Marvel Cinematic Universe", "Phase Two"),
  movie("ant-man-2015", "Ant-Man", "2015-07-17", "Marvel Studios", "Ant-Man", "Marvel Cinematic Universe", "Phase Two"),
  movie("fantastic-four-2015", "Fantastic Four", "2015-08-07", "20th Century Fox", "Fantastic Four", "Fox Marvel Universe"),
  movie("deadpool-2016", "Deadpool", "2016-02-12", "20th Century Fox", "Deadpool", "Fox X-Men Universe"),
  movie("captain-america-civil-war-2016", "Captain America: Civil War", "2016-05-06", "Marvel Studios", "Captain America", "Marvel Cinematic Universe", "Phase Three"),
  movie("x-men-apocalypse-2016", "X-Men: Apocalypse", "2016-05-27", "20th Century Fox", "X-Men", "Fox X-Men Universe"),
  movie("doctor-strange-2016", "Doctor Strange", "2016-11-04", "Marvel Studios", "Doctor Strange", "Marvel Cinematic Universe", "Phase Three"),
  movie("logan-2017", "Logan", "2017-03-03", "20th Century Fox", "Wolverine", "Fox X-Men Universe"),
  movie("guardians-galaxy-2-2017", "Guardians of the Galaxy Vol. 2", "2017-05-05", "Marvel Studios", "Guardians of the Galaxy", "Marvel Cinematic Universe", "Phase Three"),
  movie("spider-man-homecoming-2017", "Spider-Man: Homecoming", "2017-07-07", "Marvel Studios", "Spider-Man", "Marvel Cinematic Universe", "Phase Three"),
  movie("thor-ragnarok-2017", "Thor: Ragnarok", "2017-11-03", "Marvel Studios", "Thor", "Marvel Cinematic Universe", "Phase Three"),
  movie("black-panther-2018", "Black Panther", "2018-02-16", "Marvel Studios", "Black Panther", "Marvel Cinematic Universe", "Phase Three"),
  movie("avengers-infinity-war-2018", "Avengers: Infinity War", "2018-04-27", "Marvel Studios", "Avengers", "Marvel Cinematic Universe", "Phase Three"),
  movie("deadpool-2-2018", "Deadpool 2", "2018-05-18", "20th Century Fox", "Deadpool", "Fox X-Men Universe"),
  movie("ant-man-wasp-2018", "Ant-Man and the Wasp", "2018-07-06", "Marvel Studios", "Ant-Man", "Marvel Cinematic Universe", "Phase Three"),
  movie("venom-2018", "Venom", "2018-10-05", "Sony Pictures", "Venom", "Sony Spider-Man Universe"),
  movie("spider-verse-2018", "Spider-Man: Into the Spider-Verse", "2018-12-14", "Sony Pictures Animation", "Spider-Verse", "Spider-Verse"),
  movie("captain-marvel-2019", "Captain Marvel", "2019-03-08", "Marvel Studios", "Captain Marvel", "Marvel Cinematic Universe", "Phase Three"),
  movie("avengers-endgame-2019", "Avengers: Endgame", "2019-04-26", "Marvel Studios", "Avengers", "Marvel Cinematic Universe", "Phase Three"),
  movie("dark-phoenix-2019", "Dark Phoenix", "2019-06-07", "20th Century Fox", "X-Men", "Fox X-Men Universe"),
  movie("spider-man-far-from-home-2019", "Spider-Man: Far From Home", "2019-07-02", "Marvel Studios", "Spider-Man", "Marvel Cinematic Universe", "Phase Three"),
  movie("new-mutants-2020", "The New Mutants", "2020-08-28", "20th Century Fox", "X-Men", "Fox X-Men Universe"),
  movie("black-widow-2021", "Black Widow", "2021-07-09", "Marvel Studios", "Black Widow", "Marvel Cinematic Universe", "Phase Four"),
  movie("shang-chi-2021", "Shang-Chi and the Legend of the Ten Rings", "2021-09-03", "Marvel Studios", "Shang-Chi", "Marvel Cinematic Universe", "Phase Four"),
  movie("eternals-2021", "Eternals", "2021-11-05", "Marvel Studios", "Eternals", "Marvel Cinematic Universe", "Phase Four"),
  movie("spider-man-no-way-home-2021", "Spider-Man: No Way Home", "2021-12-17", "Marvel Studios", "Spider-Man", "Marvel Cinematic Universe", "Phase Four"),
  movie("doctor-strange-multiverse-madness-2022", "Doctor Strange in the Multiverse of Madness", "2022-05-06", "Marvel Studios", "Doctor Strange", "Marvel Cinematic Universe", "Phase Four"),
  movie("thor-love-thunder-2022", "Thor: Love and Thunder", "2022-07-08", "Marvel Studios", "Thor", "Marvel Cinematic Universe", "Phase Four"),
  movie("black-panther-wakanda-forever-2022", "Black Panther: Wakanda Forever", "2022-11-11", "Marvel Studios", "Black Panther", "Marvel Cinematic Universe", "Phase Four"),
  movie("morbius-2022", "Morbius", "2022-04-01", "Sony Pictures", "Spider-Man Universe", "Sony Spider-Man Universe"),
  movie("spider-verse-across-2023", "Spider-Man: Across the Spider-Verse", "2023-06-02", "Sony Pictures Animation", "Spider-Verse", "Spider-Verse"),
  movie("ant-man-quantumania-2023", "Ant-Man and the Wasp: Quantumania", "2023-02-17", "Marvel Studios", "Ant-Man", "Marvel Cinematic Universe", "Phase Five"),
  movie("guardians-galaxy-3-2023", "Guardians of the Galaxy Vol. 3", "2023-05-05", "Marvel Studios", "Guardians of the Galaxy", "Marvel Cinematic Universe", "Phase Five"),
  movie("the-marvels-2023", "The Marvels", "2023-11-10", "Marvel Studios", "Captain Marvel", "Marvel Cinematic Universe", "Phase Five"),
  movie("madame-web-2024", "Madame Web", "2024-02-14", "Sony Pictures", "Spider-Man Universe", "Sony Spider-Man Universe"),
  movie("deadpool-wolverine-2024", "Deadpool & Wolverine", "2024-07-26", "Marvel Studios", "Deadpool", "Marvel Cinematic Universe", "Phase Five"),
  movie("venom-last-dance-2024", "Venom: The Last Dance", "2024-10-25", "Sony Pictures", "Venom", "Sony Spider-Man Universe"),
  movie("kraven-2024", "Kraven the Hunter", "2024-12-13", "Sony Pictures", "Spider-Man Universe", "Sony Spider-Man Universe"),
  movie("captain-america-brave-new-world-2025", "Captain America: Brave New World", "2025-02-14", "Marvel Studios", "Captain America", "Marvel Cinematic Universe", "Phase Five"),
  movie("thunderbolts-2025", "Thunderbolts*", "2025-05-02", "Marvel Studios", "Thunderbolts", "Marvel Cinematic Universe", "Phase Five"),
  movie("fantastic-four-first-steps-2025", "The Fantastic Four: First Steps", "2025-07-25", "Marvel Studios", "Fantastic Four", "Marvel Cinematic Universe", "Phase Six"),
  series("agents-of-shield-2013", "Agents of S.H.I.E.L.D.", "2013-09-24", "Marvel Television", "Agents of S.H.I.E.L.D.", "Marvel Television"),
  series("agent-carter-2015", "Agent Carter", "2015-01-06", "Marvel Television", "Captain America", "Marvel Television"),
  series("daredevil-2015", "Marvel's Daredevil", "2015-04-10", "Marvel Television", "Daredevil", "Marvel Television"),
  series("jessica-jones-2015", "Marvel's Jessica Jones", "2015-11-20", "Marvel Television", "Defenders", "Marvel Television"),
  series("wandavision-2021", "WandaVision", "2021-01-15", "Marvel Studios", "WandaVision", "Marvel Cinematic Universe"),
  series("loki-2021", "Loki", "2021-06-09", "Marvel Studios", "Loki", "Marvel Cinematic Universe"),
  series("what-if-2021", "What If...?", "2021-08-11", "Marvel Studios Animation", "What If...?", "Marvel Cinematic Universe"),
  series("hawkeye-2021", "Hawkeye", "2021-11-24", "Marvel Studios", "Hawkeye", "Marvel Cinematic Universe"),
  series("moon-knight-2022", "Moon Knight", "2022-03-30", "Marvel Studios", "Moon Knight", "Marvel Cinematic Universe"),
  series("ms-marvel-2022", "Ms. Marvel", "2022-06-08", "Marvel Studios", "Ms. Marvel", "Marvel Cinematic Universe"),
  series("she-hulk-2022", "She-Hulk: Attorney at Law", "2022-08-18", "Marvel Studios", "She-Hulk", "Marvel Cinematic Universe"),
  series("secret-invasion-2023", "Secret Invasion", "2023-06-21", "Marvel Studios", "Secret Invasion", "Marvel Cinematic Universe"),
  series("echo-2024", "Echo", "2024-01-09", "Marvel Studios", "Echo", "Marvel Cinematic Universe"),
  series("x-men-97-2024", "X-Men '97", "2024-03-20", "Marvel Animation", "X-Men", "Fox X-Men Universe"),
  series("agatha-2024", "Agatha All Along", "2024-09-18", "Marvel Studios", "WandaVision", "Marvel Cinematic Universe"),
  series("daredevil-born-again-2025", "Daredevil: Born Again", "2025-03-04", "Marvel Studios", "Daredevil", "Marvel Cinematic Universe"),
];

export const catalogue: ContentItem[] = entries
  .map((item) => ({ ...item }))
  .sort((a, b) => (a.releaseDate ?? "").localeCompare(b.releaseDate ?? ""))
  .map((item, index) => ({ ...item, releaseOrder: index + 1 }));

export const universes = [...new Set(catalogue.map((item) => item.universe))];
export const studios = [...new Set(catalogue.map((item) => item.studio))].sort();
export const franchises = [...new Set(catalogue.map((item) => item.franchise))].sort();

export function getContentById(id: string) {
  return catalogue.find((item) => item.id === id);
}

export function releaseYear(item: ContentItem) {
  return item.releaseDate ? Number(item.releaseDate.slice(0, 4)) : null;
}

export function formatReleaseDate(date: string | null) {
  if (!date) return "Not yet announced";
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
