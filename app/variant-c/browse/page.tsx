"use client";

import { useMemo, useState } from "react";
import { AppOpenStrip, LaneHeader } from "@/components/variant-c/nav";
import { LaneStoryRow } from "@/components/variant-c/cards";
import { laneCategories, laneKeywords, laneSorts, laneStories } from "@/lib/variant-c-data";

export default function LaneBrowsePage() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Popular");
  const [page, setPage] = useState(1);
  const stories = useMemo(() => {
    const filtered = category === "All" ? laneStories : laneStories.filter((story) => story.category === category || story.tags.includes(category));
    if (sort === "Updated") return filtered.filter((story) => story.updated);
    if (sort === "Recommendation") return [...filtered].reverse();
    return filtered;
  }, [category, sort]);

  return (
    <main className="c-shell">
      <AppOpenStrip />
      <LaneHeader active="Browse" />
      <section className="c-chip-section">
        <div className="c-chip-row">
          {laneCategories.map((item) => (
            <button key={item} className={category === item ? "active" : ""} onClick={() => { setCategory(item); setPage(1); }}>
              {item}
            </button>
          ))}
        </div>
        <div className="c-chip-row">
          {laneSorts.map((item) => (
            <button key={item} className={sort === item ? "active" : ""} onClick={() => setSort(item)}>
              {item}
            </button>
          ))}
        </div>
      </section>
      <section className="c-section">
        <h1>{category} Dramas</h1>
        <p className="c-muted">Curated short dramas for fast mobile watching, with transparent mock unlock states.</p>
        {stories.map((story) => (
          <LaneStoryRow story={story} key={story.id} />
        ))}
        <div className="c-pager">
          <button onClick={() => setPage(Math.max(1, page - 1))}>Previous Page</button>
          <span>{page} / 12</span>
          <button onClick={() => setPage(page + 1)}>Next Page</button>
        </div>
      </section>
      <section className="c-section">
        <h2>Related Tags of Dramas</h2>
        <div className="c-keywords">
          {laneKeywords.slice(0, 8).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>
    </main>
  );
}
