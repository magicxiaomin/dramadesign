import Link from "next/link";
import { ArrowLeft, Bookmark, Play } from "lucide-react";
import { CoverArt, ShowRail } from "@/components/show-card";
import { getEpisodes, getShow, shows } from "@/lib/mock-data";

export default async function ShowDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const show = getShow(id);
  const episodes = getEpisodes(show).slice(0, 12);

  return (
    <main className="app-shell">
      <section className={`detail-hero cover ${show.palette}`}>
        <Link className="icon-button" href="/" aria-label="Back" style={{ position: "absolute", top: 16, left: 16, zIndex: 3 }}>
          <ArrowLeft size={20} />
        </Link>
        <div className="cover-content detail-content">
          <div className="tag-row">
            {show.tags.map((tag) => (
              <span className="tag" key={tag}>{tag}</span>
            ))}
          </div>
          <div>
            <h1 className="title">{show.title}</h1>
            <div className="muted">{show.genre} · {show.episodes} episodes · {show.freeEpisodes} free</div>
          </div>
          <p>{show.synopsis}</p>
          <div className="actions-row">
            <Link className="cta" href={`/watch/${show.id}?episode=1`}>
              <Play size={18} fill="currentColor" />
              Start watching
            </Link>
            <button className="cta secondary" aria-label="Follow show">
              <Bookmark size={18} />
              Follow
            </button>
          </div>
        </div>
      </section>

      <section className="rail">
        <div className="rail-header">
          <h2 className="rail-title">Episodes</h2>
          <span className="muted">First {show.freeEpisodes} free</span>
        </div>
        <div className="episode-grid">
          {episodes.map((episode) => (
            <Link
              key={episode.number}
              className={`episode-button ${episode.number > show.freeEpisodes ? "locked" : ""}`}
              href={`/watch/${show.id}?episode=${episode.number}`}
            >
              {episode.number}
            </Link>
          ))}
        </div>
      </section>
      <ShowRail title="More like this" shows={shows.filter((item) => item.id !== show.id).slice(0, 4)} />
    </main>
  );
}
