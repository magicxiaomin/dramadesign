"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { LaneMiniCard, LaneStoryRow } from "@/components/variant-c/cards";
import { laneKeywords, laneStories } from "@/lib/variant-c-data";

export default function LaneSearchPage() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return laneStories.slice(0, 4);
    return laneStories.filter((story) =>
      [story.title, story.category, story.hook, ...story.tags].some((field) => field.toLowerCase().includes(value)),
    );
  }, [query]);

  return (
    <main className="c-shell">
      <header className="c-search-head">
        <Link className="c-icon-button" href="/variant-c" aria-label="Back">
          <X size={20} />
        </Link>
        <label className="c-search-input">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search what you want" />
        </label>
      </header>
      <section className="c-section">
        <h1>Trending</h1>
        <div className="c-inline-cards">
          {laneStories.slice(0, 3).map((story) => (
            <LaneMiniCard story={story} key={story.id} />
          ))}
        </div>
      </section>
      <section className="c-section">
        <div className="c-section-head">
          <h2>{query ? "Results" : "You may also like"}</h2>
          {query ? <button onClick={() => setQuery("")}>Clear</button> : null}
        </div>
        {results.map((story) => (
          <LaneStoryRow story={story} key={story.id} />
        ))}
      </section>
      <section className="c-section">
        <div className="c-section-head">
          <h2>Trending keyword</h2>
          <Link href="/variant-c/browse">See more</Link>
        </div>
        <div className="c-keywords">
          {laneKeywords.map((item) => (
            <button key={item} onClick={() => setQuery(item)}>
              {item}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
