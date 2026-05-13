"use client";

import Link from "next/link";
import { Play, Search } from "lucide-react";
import { BottomNav } from "@/components/bottom-nav";
import { CoverArt } from "@/components/show-card";
import { shows } from "@/lib/mock-data";
import { useMemo, useState } from "react";

const hotTerms = ["fake marriage", "revenge", "fantasy loop", "completed", "fashion"];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return [];
    return shows.filter((show) =>
      [show.title, show.genre, ...show.tags].some((field) => field.toLowerCase().includes(value)),
    );
  }, [query]);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="eyebrow">Search</span>
          <h1 className="title">Find your next cliffhanger</h1>
        </div>
      </header>
      <label>
        <span className="muted">Title, genre, or trope</span>
        <input
          className="search-input"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try revenge or romance"
        />
      </label>
      {!query ? (
        <section className="rail">
          <h2 className="rail-title">Hot searches</h2>
          <div className="chip-row">
            {hotTerms.map((term) => (
              <button className="chip" key={term} onClick={() => setQuery(term)}>
                {term}
              </button>
            ))}
          </div>
        </section>
      ) : null}
      {query && results.length === 0 ? (
        <section className="panel" style={{ padding: 16, marginTop: 18 }}>
          <Search size={24} />
          <h2 className="rail-title">No matches yet</h2>
          <p className="muted">Try a broader genre or one of the hot searches.</p>
        </section>
      ) : null}
      {results.map((show) => (
        <article className="result-card" key={show.id}>
          <Link href={`/show/${show.id}`}>
            <CoverArt show={show} className="poster" />
          </Link>
          <div style={{ display: "grid", gap: 8 }}>
            <div>
              <h3>{show.title}</h3>
              <div className="muted">{show.genre} · {show.episodes} episodes</div>
            </div>
            <div className="actions-row">
              <Link className="cta" href={`/watch/${show.id}?episode=1`}>
                <Play size={16} fill="currentColor" />
                Play
              </Link>
              <Link className="cta secondary" href={`/show/${show.id}`}>Details</Link>
            </div>
          </div>
        </article>
      ))}
      <BottomNav active="Search" />
    </main>
  );
}
