"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, List, Lock, Pause, Play } from "lucide-react";
import { use, useState } from "react";
import { LaneUnlock } from "@/components/variant-c/unlock";
import { getLaneStory } from "@/lib/variant-c-data";

export default function LaneWatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const search = useSearchParams();
  const story = getLaneStory(id);
  const episode = Number(search.get("episode") ?? "1");
  const unlocked = search.get("unlocked") === "1";
  const locked = episode > story.freeEpisodes && !unlocked;
  const [playing, setPlaying] = useState(!locked);
  const [drawer, setDrawer] = useState(locked);

  return (
    <main className="c-watch-shell">
      <section className={`c-watch ${story.palette}`}>
        <header className="c-watch-top">
          <Link href={`/variant-c/show/${story.id}`} className="c-icon-button" aria-label="Back">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <strong>{story.title}</strong>
            <span>EP {episode}</span>
          </div>
          <Link href={`/variant-c/episodes/${story.id}`} className="c-icon-button" aria-label="Episodes">
            <List size={20} />
          </Link>
        </header>
        <button className="c-play-button" onClick={() => !locked && setPlaying((value) => !value)} aria-label="Toggle playback">
          {locked ? <Lock size={34} /> : playing ? <Pause size={34} /> : <Play size={34} fill="currentColor" />}
        </button>
        <footer className="c-watch-bottom">
          <div className="c-tags">
            <span>{story.category}</span>
            <span>{locked ? "Locked" : "Now playing"}</span>
          </div>
          <h1>Episode {episode}</h1>
          <p>{locked ? "Unlock to continue this short drama." : story.hook}</p>
          <div className="c-progress">
            <span style={{ width: locked ? "0%" : `${Math.min(92, 18 + episode * 9)}%` }} />
          </div>
        </footer>
      </section>
      {drawer ? <LaneUnlock story={story} episode={episode} onClose={() => setDrawer(false)} /> : null}
    </main>
  );
}
