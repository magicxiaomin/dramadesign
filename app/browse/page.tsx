"use client";

import { useMemo, useState } from "react";
import { BottomNav } from "@/components/bottom-nav";
import { ShowCard } from "@/components/show-card";
import { TopBar } from "@/components/topbar";
import { genres, shows } from "@/lib/mock-data";

export default function BrowsePage() {
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("Hot");

  const filtered = useMemo(() => {
    const base = genre === "All" ? shows : shows.filter((show) => show.genre === genre);
    if (sort === "Completed") return base.filter((show) => show.completed);
    if (sort === "New") return [...base].reverse();
    return base;
  }, [genre, sort]);

  return (
    <main className="app-shell">
      <TopBar eyebrow="Browse" title="Find a mood" />
      <div className="chip-row" aria-label="Genres">
        {genres.map((item) => (
          <button key={item} className={`chip ${genre === item ? "active" : ""}`} onClick={() => setGenre(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="chip-row" aria-label="Sort">
        {["Hot", "New", "Completed"].map((item) => (
          <button key={item} className={`seg-button ${sort === item ? "active" : ""}`} onClick={() => setSort(item)}>
            {item}
          </button>
        ))}
      </div>
      <section className="grid" style={{ marginTop: 14 }}>
        {filtered.map((show) => (
          <ShowCard key={show.id} show={show} />
        ))}
      </section>
      {filtered.length === 0 ? <p className="muted">No completed shows in this genre yet.</p> : null}
      <BottomNav active="Browse" />
    </main>
  );
}
