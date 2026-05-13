export type Show = {
  id: string;
  title: string;
  genre: string;
  tags: string[];
  episodes: number;
  freeEpisodes: number;
  synopsis: string;
  palette: string;
  progressEpisode?: number;
  progressPercent?: number;
  completed?: boolean;
  trending?: boolean;
};

export type Episode = {
  number: number;
  title: string;
  duration: string;
};

export const shows: Show[] = [
  {
    id: "midnight-contract",
    title: "Midnight Contract",
    genre: "Romance",
    tags: ["Fake Marriage", "Power Couple", "New"],
    episodes: 64,
    freeEpisodes: 4,
    synopsis:
      "A contract marriage between a crisis manager and a private hotel heir turns into a public game of trust, secrets, and impossible timing.",
    palette: "aurora",
    progressEpisode: 3,
    progressPercent: 62,
    trending: true,
  },
  {
    id: "glass-heiress",
    title: "Glass Heiress",
    genre: "Revenge",
    tags: ["Comeback", "Family", "Hot"],
    episodes: 58,
    freeEpisodes: 5,
    synopsis:
      "After being erased from her own company, a quiet designer returns with a new name and a sharper plan.",
    palette: "ember",
    trending: true,
  },
  {
    id: "second-sun",
    title: "Second Sun",
    genre: "Fantasy",
    tags: ["Choice", "Mystery", "VIP"],
    episodes: 72,
    freeEpisodes: 3,
    synopsis:
      "A paramedic wakes inside the same day again and again, each loop bringing her closer to a hidden city beneath the hospital.",
    palette: "solar",
  },
  {
    id: "north-star-cafe",
    title: "North Star Cafe",
    genre: "Drama",
    tags: ["Healing", "Completed"],
    episodes: 42,
    freeEpisodes: 6,
    synopsis:
      "Three strangers inherit a closed night cafe and discover every regular has one unfinished story.",
    palette: "moss",
    completed: true,
  },
  {
    id: "silent-verdict",
    title: "Silent Verdict",
    genre: "Thriller",
    tags: ["Courtroom", "Suspense"],
    episodes: 50,
    freeEpisodes: 4,
    synopsis:
      "A junior attorney finds a recording that could clear her brother, but every witness vanishes before sunrise.",
    palette: "violet",
  },
  {
    id: "runway-after-rain",
    title: "Runway After Rain",
    genre: "Romance",
    tags: ["Fashion", "Second Chance"],
    episodes: 48,
    freeEpisodes: 4,
    synopsis:
      "A stylist returns to the fashion house that rejected her, only to become the creative lead for her former rival.",
    palette: "pearl",
  },
];

export const genres = ["All", "Romance", "Revenge", "Fantasy", "Drama", "Thriller"];

export const rechargePlans = [
  { id: "starter", label: "Starter", coins: 90, bonus: 10, price: "$1.99" },
  { id: "continue", label: "Continue Pack", coins: 260, bonus: 60, price: "$4.99", featured: true },
  { id: "binge", label: "Binge Pack", coins: 620, bonus: 180, price: "$9.99" },
];

export const passPlan = {
  label: "7-Day Drama Pass",
  price: "$6.99",
  benefits: ["Eligible series included", "No coin prompt on included episodes", "Cancel anytime"],
};

export function getShow(id: string) {
  return shows.find((show) => show.id === id) ?? shows[0];
}

export function getEpisodes(show: Show): Episode[] {
  return Array.from({ length: show.episodes }, (_, index) => ({
    number: index + 1,
    title: index === 0 ? "The Hook" : index === show.freeEpisodes ? "The Door Closes" : `Episode ${index + 1}`,
    duration: `${index % 2 === 0 ? "1:08" : "0:56"}`,
  }));
}

export function episodePrice(episodeNumber: number) {
  return episodeNumber <= 4 ? 0 : episodeNumber <= 20 ? 42 : 58;
}
