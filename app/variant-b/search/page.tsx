"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { VariantBottomNav } from "@/components/variant-b/bottom-nav";
import { StoryRow } from "@/components/variant-b/story-card";
import { variantStories, variantTrending } from "@/lib/variant-b-data";

export default function VariantBSearch() {
  return (
    <Suspense fallback={<main className="b-shell"><section className="b-search-page-head" /></main>}>
      <VariantBSearchInner />
    </Suspense>
  );
}

function VariantBSearchInner() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return variantStories.slice(0, 5);
    return variantStories.filter((story) =>
      [story.title, story.genre, story.synopsis, ...story.tags].some((field) => field.toLowerCase().includes(value)),
    );
  }, [query]);

  return (
    <main className="b-shell">
      <section className="b-search-page-head">
        <Link href="/variant-b" className="b-icon-button" aria-label="Back">
          <X size={20} />
        </Link>
        <label className="b-search-input">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Enter the mini-series title" />
        </label>
      </section>

      <section className="b-section">
        <div className="b-section-head">
          <h2>Trending series</h2>
        </div>
        <div className="b-trend-list">
          {variantTrending.map((item) => (
            <button key={item} onClick={() => setQuery(item)}>
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="b-section">
        <div className="b-section-head">
          <h2>{query ? "Search results" : "Other mini-series"}</h2>
          {query ? <button onClick={() => setQuery("")}>Clear</button> : null}
        </div>
        {results.length ? results.map((story) => <StoryRow story={story} key={story.id} />) : <div className="b-empty">No title matched that clue.</div>}
      </section>

      <VariantBottomNav active="Search" />
    </main>
  );
}
