import Link from "next/link";
import { AppOpenStrip, LaneHeader } from "@/components/variant-c/nav";
import { getLaneEpisodes, getLaneStory } from "@/lib/variant-c-data";

export default async function LaneEpisodesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const story = getLaneStory(id);
  const episodes = getLaneEpisodes(story);

  return (
    <main className="c-shell">
      <AppOpenStrip />
      <LaneHeader active="Browse" />
      <section className="c-section">
        <span className="c-breadcrumb">Home / {story.category} / {story.title}</span>
        <h1>{story.title} Full Episodes</h1>
        <p className="c-muted">{story.episodes} Episodes</p>
        <div className="c-episode-list">
          {episodes.map((episode) => (
            <Link className={episode.locked ? "locked" : ""} href={`/variant-c/watch/${story.id}?episode=${episode.number}`} key={episode.number}>
              <span>{story.title}</span>
              <b>EP {episode.number}</b>
            </Link>
          ))}
        </div>
        <div className="c-pager">
          <button>Previous Page</button>
          <span>1 / {Math.ceil(story.episodes / 24)}</span>
          <button>Next Page</button>
        </div>
      </section>
    </main>
  );
}
