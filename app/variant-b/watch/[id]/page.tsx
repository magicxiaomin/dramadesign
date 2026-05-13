"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, List, Lock, Pause, Play } from "lucide-react";
import { use, useState } from "react";
import { UnlockDrawer } from "@/components/variant-b/unlock-drawer";
import { getVariantStory } from "@/lib/variant-b-data";

export default function VariantBWatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const story = getVariantStory(id);
  const episode = Number(searchParams.get("episode") ?? "1");
  const unlocked = searchParams.get("unlocked") === "1";
  const locked = episode > story.freeEpisodes && !unlocked;
  const [playing, setPlaying] = useState(!locked);
  const [drawer, setDrawer] = useState(locked);

  return (
    <main className="b-watch-shell">
      <section className={`b-watch-stage ${story.palette}`}>
        <header className="b-watch-top">
          <Link href={`/variant-b/show/${story.id}`} className="b-icon-button" aria-label="Back to details">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <strong>{story.title}</strong>
            <span>EP {episode}</span>
          </div>
          <Link href={`/variant-b/show/${story.id}`} className="b-icon-button" aria-label="Episode list">
            <List size={20} />
          </Link>
        </header>

        <button className="b-watch-play" onClick={() => !locked && setPlaying((value) => !value)} aria-label="Toggle playback">
          {locked ? <Lock size={34} /> : playing ? <Pause size={34} /> : <Play size={34} fill="currentColor" />}
        </button>

        <footer className="b-watch-bottom">
          <div className="b-tag-line">
            <span>{story.genre}</span>
            <span>{locked ? "Locked" : "Preview"}</span>
          </div>
          <h1>Episode {episode}</h1>
          <p>{locked ? "This chapter opens after the free preview." : "The story continues in short, vertical chapters."}</p>
          <div className="b-progress">
            <span style={{ width: locked ? "0%" : `${Math.min(90, 18 + episode * 10)}%` }} />
          </div>
        </footer>
      </section>
      {drawer ? <UnlockDrawer story={story} episode={episode} onClose={() => setDrawer(false)} /> : null}
    </main>
  );
}
