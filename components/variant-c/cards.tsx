import Link from "next/link";
import { Play } from "lucide-react";
import type { LaneStory } from "@/lib/variant-c-data";

export function LanePoster({ story, className = "" }: { story: LaneStory; className?: string }) {
  return (
    <div className={`c-poster ${story.palette} ${className}`}>
      <span>{story.episodes} EP</span>
    </div>
  );
}

export function PromoTopUp() {
  return (
    <Link className="c-topup-promo" href="/variant-c/top-up">
      <div>
        <strong>Score 10% extra value on web</strong>
        <span>Transparent mock packs for this prototype</span>
      </div>
      <b>Top Up Now</b>
    </Link>
  );
}

export function LaneStoryRow({ story }: { story: LaneStory }) {
  return (
    <Link className="c-story-row" href={`/variant-c/show/${story.id}`}>
      <LanePoster story={story} />
      <div className="c-story-copy">
        <h3>{story.title}</h3>
        <div className="c-tags">
          {story.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <p>{story.hook}</p>
        <div className="c-metrics">
          <span>{story.heat}</span>
          <span>{story.follows}</span>
        </div>
      </div>
    </Link>
  );
}

export function LaneMiniCard({ story }: { story: LaneStory }) {
  return (
    <Link className="c-mini-card" href={`/variant-c/show/${story.id}`}>
      <LanePoster story={story} />
      <h3>{story.title}</h3>
      <span>{story.category}</span>
    </Link>
  );
}

export function DetailHero({ story }: { story: LaneStory }) {
  return (
    <section className="c-detail-hero">
      <LanePoster story={story} className="large" />
      <div className="c-detail-copy">
        <span className="c-breadcrumb">Home / {story.category}</span>
        <h1>{story.title}</h1>
        <div className="c-metrics">
          <span>{story.category}</span>
          <span>{story.heat}</span>
          <span>{story.follows}</span>
        </div>
        <p>{story.hook}</p>
        <div className="c-tags">
          {story.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="c-actions">
          <Link className="c-primary" href={`/variant-c/watch/${story.id}?episode=1`}>
            <Play size={18} fill="currentColor" />
            Watch
          </Link>
          <Link className="c-secondary" href={`/variant-c/episodes/${story.id}`}>
            {story.episodes} Episodes
          </Link>
        </div>
      </div>
    </section>
  );
}
