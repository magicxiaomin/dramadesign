export type VariantStory = {
  id: string;
  title: string;
  genre: string;
  tags: string[];
  episodes: number;
  freeEpisodes: number;
  synopsis: string;
  palette: string;
  leadEpisode: string;
  completed?: boolean;
  rank?: string;
};

export const variantStories: VariantStory[] = [
  {
    id: "after-the-veil",
    title: "After the Veil",
    genre: "Hidden Identity",
    tags: ["Revenge", "Contract Bond", "Single Parent"],
    episodes: 72,
    freeEpisodes: 6,
    synopsis:
      "A quiet archivist signs a public engagement contract to protect her son, then discovers the family trying to buy her silence has been chasing the wrong heir.",
    palette: "b-iris",
    leadEpisode: "EP 1",
    rank: "Rising",
  },
  {
    id: "borrowed-crown",
    title: "Borrowed Crown",
    genre: "Royal Switch",
    tags: ["Disguise", "Court Intrigue", "Slow Burn"],
    episodes: 95,
    freeEpisodes: 8,
    synopsis:
      "Raised as a clerk, Mira is pulled into a palace trial when her face matches the missing prince. Every ceremony becomes a trap with witnesses on both sides.",
    palette: "b-crown",
    leadEpisode: "EP 1",
    completed: true,
  },
  {
    id: "paper-moon-deal",
    title: "Paper Moon Deal",
    genre: "Fake Marriage",
    tags: ["Office Romance", "Billionaire", "Secrets"],
    episodes: 60,
    freeEpisodes: 5,
    synopsis:
      "A merger fixer needs a spouse for one week. The designer he hires has her own reason to enter the boardroom under a different last name.",
    palette: "b-moon",
    leadEpisode: "EP 1",
    rank: "Most searched",
  },
  {
    id: "wild-card-healer",
    title: "Wild Card Healer",
    genre: "Miracle Healer",
    tags: ["Urban Hero", "Power Play", "Found Family"],
    episodes: 54,
    freeEpisodes: 7,
    synopsis:
      "A night-shift medic can read the last hour of a patient's life. When a casino heir collapses in her clinic, the cure points back to her missing sister.",
    palette: "b-healer",
    leadEpisode: "EP 1",
  },
  {
    id: "city-of-second-snow",
    title: "City of Second Snow",
    genre: "Rebirth",
    tags: ["Time Loop", "Mystery", "Redemption"],
    episodes: 48,
    freeEpisodes: 4,
    synopsis:
      "On the morning after her failed confession, a radio producer wakes up three years earlier with one chance to stop the scandal she once created.",
    palette: "b-snow",
    leadEpisode: "EP 1",
  },
  {
    id: "the-quiet-alibi",
    title: "The Quiet Alibi",
    genre: "Suspense",
    tags: ["Lawyer", "Crime", "Hard-won Love"],
    episodes: 66,
    freeEpisodes: 5,
    synopsis:
      "A public defender wins an impossible case, then receives a recording proving the real culprit has been sitting in the courtroom every day.",
    palette: "b-alibi",
    leadEpisode: "EP 1",
  },
];

export const variantGenres = [
  "All",
  "Hidden Identity",
  "Revenge",
  "Fake Marriage",
  "Royal Switch",
  "Miracle Healer",
  "Rebirth",
  "Suspense",
  "Office Romance",
  "Single Parent",
  "Court Intrigue",
  "Urban Hero",
  "Time Loop",
  "Crime",
  "Slow Burn",
];

export const variantTrending = [
  "hidden heir",
  "contract bond",
  "rebirth revenge",
  "royal switch",
  "miracle healer",
  "fake marriage",
];

export const variantPasses = [
  { id: "day", label: "Daily Story Pass", price: "$2.99", detail: "24-hour access to included episodes" },
  { id: "week", label: "7-Day Catalog Pass", price: "$8.99", detail: "Best for finishing one long series", featured: true },
  { id: "coins", label: "Episode Coin Pack", price: "$4.99", detail: "Unlock 8-10 standard episodes" },
];

export function getVariantStory(id: string) {
  return variantStories.find((story) => story.id === id) ?? variantStories[0];
}

export function getVariantRanges(story: VariantStory) {
  const size = story.episodes > 72 ? 40 : 24;
  const ranges: Array<{ label: string; start: number; end: number }> = [];
  for (let start = 1; start <= story.episodes; start += size) {
    ranges.push({ label: `${start}-${Math.min(start + size - 1, story.episodes)}`, start, end: Math.min(start + size - 1, story.episodes) });
  }
  return ranges;
}

export function getVariantEpisodes(story: VariantStory, start = 1, end = 24) {
  return Array.from({ length: Math.max(0, Math.min(story.episodes, end) - start + 1) }, (_, index) => {
    const number = start + index;
    return {
      number,
      locked: number > story.freeEpisodes,
      title: number === story.freeEpisodes + 1 ? "The line is crossed" : `Episode ${number}`,
    };
  });
}
