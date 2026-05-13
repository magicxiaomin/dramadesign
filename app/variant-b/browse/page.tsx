"use client";

import { Suspense } from "react";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { VariantBottomNav } from "@/components/variant-b/bottom-nav";
import { GenreCloud } from "@/components/variant-b/genre-cloud";
import { VariantHeader } from "@/components/variant-b/header";
import { StoryRow } from "@/components/variant-b/story-card";
import { variantStories } from "@/lib/variant-b-data";

export default function VariantBBrowse() {
  return (
    <Suspense fallback={<main className="b-shell"><VariantHeader compact /></main>}>
      <VariantBBrowseInner />
    </Suspense>
  );
}

function VariantBBrowseInner() {
  const params = useSearchParams();
  const [active, setActive] = useState(params.get("genre") ?? "All");

  const stories = useMemo(() => {
    if (active === "All") return variantStories;
    return variantStories.filter((story) => story.genre === active || story.tags.includes(active));
  }, [active]);

  return (
    <main className="b-shell">
      <VariantHeader compact />
      <section className="b-page-title">
        <span className="b-row-kicker">Genre</span>
        <h1>Find by trope</h1>
      </section>
      <GenreCloud active={active} onSelect={setActive} />
      <section className="b-section">
        <div className="b-section-head">
          <h2>{active === "All" ? "All mini-series" : active}</h2>
          <span>{stories.length} results</span>
        </div>
        {stories.length ? (
          stories.map((story) => <StoryRow story={story} key={story.id} />)
        ) : (
          <div className="b-empty">No stories in this genre yet.</div>
        )}
      </section>
      <VariantBottomNav active="Genre" />
    </main>
  );
}
