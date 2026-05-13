"use client";

import Link from "next/link";
import { use, useMemo, useState } from "react";
import { ArrowLeft, Play, Share2 } from "lucide-react";
import { StoryRow, VariantPoster } from "@/components/variant-b/story-card";
import { getVariantEpisodes, getVariantRanges, getVariantStory, variantStories } from "@/lib/variant-b-data";

export default function VariantBShowPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const story = getVariantStory(id);
  const ranges = getVariantRanges(story);
  const [range, setRange] = useState(ranges[0]);
  const episodes = useMemo(() => getVariantEpisodes(story, range.start, range.end), [story, range]);

  return (
    <main className="b-shell no-nav">
      <header className="b-detail-top">
        <Link className="b-icon-button" href="/variant-b" aria-label="Back">
          <ArrowLeft size={20} />
        </Link>
        <Link className="b-icon-button" href="/variant-b/search" aria-label="Search">
          <Share2 size={19} />
        </Link>
      </header>

      <section className="b-inline-preview">
        <VariantPoster story={story} className="large" />
        <Link className="b-preview-play" href={`/variant-b/watch/${story.id}?episode=1`} aria-label="Play episode 1">
          <Play size={26} fill="currentColor" />
        </Link>
      </section>

      <section className="b-detail-copy">
        <span className="b-row-kicker">English</span>
        <h1>{story.title} 01</h1>
        <div className="b-tag-line">
          {story.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <p>{story.synopsis}</p>
      </section>

      <section className="b-section">
        <div className="b-section-head">
          <h2>Episodes</h2>
          <span>
            ({range.start}/{story.episodes})
          </span>
        </div>
        <div className="b-range-row">
          {ranges.map((item) => (
            <button key={item.label} className={item.label === range.label ? "active" : ""} onClick={() => setRange(item)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="b-episode-grid">
          {episodes.map((episode) => (
            <Link
              href={`/variant-b/watch/${story.id}?episode=${episode.number}`}
              className={episode.locked ? "locked" : ""}
              key={episode.number}
            >
              EP {episode.number}
            </Link>
          ))}
        </div>
      </section>

      <section className="b-section">
        <div className="b-section-head">
          <h2>Must-watch list</h2>
        </div>
        {variantStories.filter((item) => item.id !== story.id).slice(0, 3).map((item) => (
          <StoryRow story={item} key={item.id} />
        ))}
      </section>
    </main>
  );
}
