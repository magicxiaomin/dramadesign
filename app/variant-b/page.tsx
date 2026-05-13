import Link from "next/link";
import { Search } from "lucide-react";
import { VariantBottomNav } from "@/components/variant-b/bottom-nav";
import { VariantHeader } from "@/components/variant-b/header";
import { FeaturedStory, StoryRow } from "@/components/variant-b/story-card";
import { variantGenres, variantStories, variantTrending } from "@/lib/variant-b-data";

export default function VariantBHome() {
  const featured = variantStories[0];

  return (
    <main className="b-shell">
      <VariantHeader />
      <section className="b-search-hero">
        <Link className="b-search-box" href="/variant-b/search">
          <Search size={20} />
          <span>Enter a title, trope, or episode clue</span>
        </Link>
        <div className="b-language-row">
          <span>English catalog</span>
          <span>Prototype B</span>
        </div>
      </section>

      <FeaturedStory story={featured} />

      <section className="b-section">
        <div className="b-section-head">
          <h2>Genre index</h2>
          <Link href="/variant-b/browse">View all</Link>
        </div>
        <div className="b-mini-cloud">
          {variantGenres.slice(1, 10).map((genre) => (
            <Link href={`/variant-b/browse?genre=${encodeURIComponent(genre)}`} key={genre}>
              {genre}
            </Link>
          ))}
        </div>
      </section>

      <section className="b-section">
        <div className="b-section-head">
          <h2>Trending searches</h2>
          <Link href="/variant-b/search">Search</Link>
        </div>
        <div className="b-trend-list">
          {variantTrending.slice(0, 4).map((item) => (
            <Link href={`/variant-b/search?q=${encodeURIComponent(item)}`} key={item}>
              {item}
            </Link>
          ))}
        </div>
      </section>

      <section className="b-section">
        <div className="b-section-head">
          <h2>You may like</h2>
        </div>
        {variantStories.slice(1, 5).map((story) => (
          <StoryRow story={story} key={story.id} />
        ))}
      </section>

      <VariantBottomNav active="Home" />
    </main>
  );
}
