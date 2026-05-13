import Link from "next/link";
import { Play } from "lucide-react";
import type { VariantStory } from "@/lib/variant-b-data";

export function VariantPoster({ story, className = "" }: { story: VariantStory; className?: string }) {
  return (
    <div className={`b-poster ${story.palette} ${className}`}>
      <div className="b-poster-number">{story.leadEpisode}</div>
    </div>
  );
}

export function StoryRow({ story, hrefPrefix = "/variant-b" }: { story: VariantStory; hrefPrefix?: string }) {
  return (
    <Link className="b-story-row" href={`${hrefPrefix}/show/${story.id}`}>
      <VariantPoster story={story} />
      <div className="b-story-copy">
        <div className="b-row-kicker">{story.rank ?? story.genre}</div>
        <h3>{story.title}</h3>
        <p>{story.synopsis}</p>
        <div className="b-meta-line">
          <span>{story.episodes} eps</span>
          <span>{story.freeEpisodes} free</span>
          <span>{story.genre}</span>
        </div>
      </div>
    </Link>
  );
}

export function FeaturedStory({ story }: { story: VariantStory }) {
  return (
    <section className={`b-feature ${story.palette}`}>
      <div className="b-feature-copy">
        <span className="b-row-kicker">Tonight's lead</span>
        <h1>{story.title}</h1>
        <p>{story.synopsis}</p>
        <div className="b-tag-line">
          {story.tags.slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="b-actions">
          <Link className="b-primary" href={`/variant-b/watch/${story.id}?episode=1`}>
            <Play size={18} fill="currentColor" />
            Watch EP1
          </Link>
          <Link className="b-secondary" href={`/variant-b/show/${story.id}`}>
            Details
          </Link>
        </div>
      </div>
    </section>
  );
}
