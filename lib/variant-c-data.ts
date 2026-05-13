export type LaneStory = {
  id: string;
  title: string;
  category: string;
  tags: string[];
  episodes: number;
  freeEpisodes: number;
  heat: string;
  follows: string;
  hook: string;
  palette: string;
  updated?: boolean;
};

export const laneStories: LaneStory[] = [
  {
    id: "skyline-odd-job",
    title: "Skyline Odd-Job King",
    category: "Urban",
    tags: ["Underdog Rise", "CEO", "Counterattack", "Business"],
    episodes: 59,
    freeEpisodes: 4,
    heat: "2.7M",
    follows: "420K",
    hook:
      "A delivery worker who once saved a founder returns as the quiet owner of an aerospace firm, just as the founder's family sells him out.",
    palette: "c-steel",
    updated: true,
  },
  {
    id: "nurse-at-midnight",
    title: "Nurse at Midnight",
    category: "Romance",
    tags: ["Sweet", "CEO", "One-Night Stand", "Chasing Love"],
    episodes: 64,
    freeEpisodes: 5,
    heat: "1.9M",
    follows: "310K",
    hook:
      "A guarded hospital heir can only sleep after hearing one nurse's voice, but the nurse has promised herself never to be owned by anyone.",
    palette: "c-rose",
  },
  {
    id: "general-next-door",
    title: "General Next Door",
    category: "Thriller",
    tags: ["Revenge", "Cute Kids", "Betrayal", "Justice"],
    episodes: 72,
    freeEpisodes: 6,
    heat: "4.1M",
    follows: "690K",
    hook:
      "A mother framed for a crime finds shelter with a decorated commander, and together they reopen the case that nearly erased her son.",
    palette: "c-ruby",
  },
  {
    id: "construction-dad",
    title: "Construction Dad",
    category: "Romance",
    tags: ["Secret Identity", "Cute Kids", "Female CEO", "Contract Marriage"],
    episodes: 68,
    freeEpisodes: 5,
    heat: "3.4M",
    follows: "580K",
    hook:
      "A bricklayer mocked by everyone is suddenly called dad by a CEO's daughter, and one necklace turns the city's gossip upside down.",
    palette: "c-gold",
  },
  {
    id: "tutorial-breaker",
    title: "Tutorial Breaker",
    category: "Fantasy",
    tags: ["System", "Anime", "God of War", "Counterattack"],
    episodes: 86,
    freeEpisodes: 8,
    heat: "6.2M",
    follows: "760K",
    hook:
      "A failed player discovers the tutorial is the real world in disguise and starts breaking every rule the game uses to keep people weak.",
    palette: "c-violet",
    updated: true,
  },
  {
    id: "ancient-hotpot",
    title: "Ancient Hotpot Riches",
    category: "Ancient",
    tags: ["Time Travel", "Family", "Strong Female Lead", "Counterattack"],
    episodes: 52,
    freeEpisodes: 6,
    heat: "980K",
    follows: "140K",
    hook:
      "A chef wakes in a famine year with one copper pot, a secret spice pouch, and an entire village betting against her survival.",
    palette: "c-jade",
  },
];

export const laneCategories = ["All", "Fantasy", "Urban", "Romance", "Thriller", "Superpower", "Ancient", "Suspense"];
export const laneSorts = ["Popular", "Recommendation", "Updated"];
export const laneKeywords = [
  "coming back from the dead",
  "double life billionaire",
  "odd-job worker",
  "strong female lead",
  "forbidden love",
  "second chance",
  "secret identity",
  "cute kids",
  "CEO pays for love",
  "revenge comeback",
];

export const laneResources = [
  {
    date: "14 Jan",
    category: "Urban",
    title: "How underdog comeback stories turn a small favor into a full revenge engine",
    author: "Mira",
  },
  {
    date: "04 Feb",
    category: "Romance",
    title: "From fake poor husband to real feelings: why hidden status stories keep working",
    author: "Lena",
  },
  {
    date: "29 Jan",
    category: "Fantasy",
    title: "System stories and instant stakes: making a tutorial feel like a battlefield",
    author: "Ari",
  },
];

export const lanePacks = [
  { id: "starter", label: "Starter Web Pack", coins: 180, bonus: 18, price: "$2.99" },
  { id: "value", label: "10% Extra Web Pack", coins: 520, bonus: 70, price: "$7.99", featured: true },
  { id: "binge", label: "Binge Web Pack", coins: 1280, bonus: 210, price: "$14.99" },
];

export function getLaneStory(id: string) {
  return laneStories.find((story) => story.id === id) ?? laneStories[0];
}

export function getLaneEpisodes(story: LaneStory, page = 1) {
  const pageSize = 24;
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(story.episodes, start + pageSize - 1);
  return Array.from({ length: Math.max(0, end - start + 1) }, (_, index) => {
    const number = start + index;
    return { number, locked: number > story.freeEpisodes };
  });
}
