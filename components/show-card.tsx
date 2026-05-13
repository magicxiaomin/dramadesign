import Link from "next/link";
import { Play } from "lucide-react";
import type { Show } from "@/lib/mock-data";

export function CoverArt({ show, className = "" }: { show: Show; className?: string }) {
  return (
    <div className={`cover ${show.palette} ${className}`}>
      <div className="cover-content" style={{ padding: 10 }}>
        <span className="tag">{show.genre}</span>
      </div>
    </div>
  );
}

export function ShowCard({ show }: { show: Show }) {
  return (
    <Link className="show-card" href={`/show/${show.id}`}>
      <CoverArt show={show} className="poster" />
      <div>
        <h3>{show.title}</h3>
        <div className="muted">{show.episodes} eps · {show.freeEpisodes} free</div>
      </div>
    </Link>
  );
}

export function HeroShowCard({ show }: { show: Show }) {
  return (
    <section className={`hero-card cover ${show.palette}`}>
      <div className="cover-content">
        <div className="tag-row">
          {show.tags.slice(0, 3).map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>
        <h2 className="title" style={{ marginTop: 12 }}>{show.title}</h2>
        <p className="muted" style={{ maxWidth: 300 }}>{show.synopsis}</p>
        <div className="actions-row">
          <Link className="cta" href={`/watch/${show.id}?episode=1`}>
            <Play size={18} fill="currentColor" />
            Start watching
          </Link>
          <Link className="cta secondary" href={`/show/${show.id}`}>
            Details
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ShowRail({ title, shows }: { title: string; shows: Show[] }) {
  return (
    <section className="rail">
      <div className="rail-header">
        <h2 className="rail-title">{title}</h2>
        <Link className="muted" href="/browse">See all</Link>
      </div>
      <div className="scroll-row">
        {shows.map((show) => (
          <ShowCard key={show.id} show={show} />
        ))}
      </div>
    </section>
  );
}
