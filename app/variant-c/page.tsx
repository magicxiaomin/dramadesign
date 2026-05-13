import Link from "next/link";
import { AppOpenStrip, LaneHeader } from "@/components/variant-c/nav";
import { LaneMiniCard, LaneStoryRow, PromoTopUp } from "@/components/variant-c/cards";
import { laneStories } from "@/lib/variant-c-data";

export default function GoodShortInspiredHome() {
  return (
    <main className="c-shell">
      <LaneHeader active="Discover" />
      <PromoTopUp />
      <section className="c-section">
        <div className="c-section-head">
          <h1>Most Trending</h1>
          <Link href="/variant-c/browse">More</Link>
        </div>
        {laneStories.slice(0, 4).map((story) => (
          <LaneStoryRow story={story} key={story.id} />
        ))}
      </section>
      <AppOpenStrip />
      <section className="c-section">
        <div className="c-section-head">
          <h2>New Release</h2>
        </div>
        <div className="c-card-grid">
          {laneStories.filter((story) => story.updated).map((story) => (
            <LaneMiniCard story={story} key={story.id} />
          ))}
        </div>
      </section>
    </main>
  );
}
