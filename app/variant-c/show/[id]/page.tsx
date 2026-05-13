import Link from "next/link";
import { Bookmark, Share2 } from "lucide-react";
import { DetailHero, LaneStoryRow } from "@/components/variant-c/cards";
import { AppOpenStrip, LaneHeader } from "@/components/variant-c/nav";
import { getLaneStory, laneStories } from "@/lib/variant-c-data";

export default async function LaneShowPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const story = getLaneStory(id);

  return (
    <main className="c-shell">
      <AppOpenStrip />
      <LaneHeader active="Browse" />
      <DetailHero story={story} />
      <section className="c-section">
        <div className="c-actions">
          <Link className="c-secondary" href="/variant-c/following">
            <Bookmark size={17} />
            Add to following
          </Link>
          <button className="c-secondary">
            <Share2 size={17} />
            Share
          </button>
        </div>
        <div className="c-info-list">
          <span>{story.episodes} Episodes</span>
          <span>Language English</span>
        </div>
      </section>
      <section className="c-section">
        <div className="c-section-head">
          <h2>You Might Like</h2>
        </div>
        {laneStories.filter((item) => item.id !== story.id).slice(0, 4).map((item) => (
          <LaneStoryRow story={item} key={item.id} />
        ))}
      </section>
    </main>
  );
}
