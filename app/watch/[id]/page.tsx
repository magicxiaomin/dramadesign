"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Bookmark, Coins, List, Lock, Pause, Play, Share2 } from "lucide-react";
import { use, useMemo, useState } from "react";
import { EpisodeSheet, LockSheet, LoginSheet } from "@/components/sheets";
import { episodePrice, getShow } from "@/lib/mock-data";

export default function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const show = getShow(id);
  const episode = Number(searchParams.get("episode") ?? "1");
  const unlocked = searchParams.get("unlocked") === "1";
  const [playing, setPlaying] = useState(true);
  const [episodeSheet, setEpisodeSheet] = useState(false);
  const [lockSheet, setLockSheet] = useState(episode > show.freeEpisodes && !unlocked);
  const [loginSheet, setLoginSheet] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const locked = episode > show.freeEpisodes && !unlocked;
  const progress = useMemo(() => Math.min(88, 16 + episode * 9), [episode]);

  return (
    <main className="player-shell">
      <section className={`player cover ${show.palette}`}>
        <div className="video-stage" onClick={() => setPlaying((value) => !value)} role="button" aria-label="Toggle playback">
          <div className="play-symbol">
            {locked ? <Lock size={34} /> : playing ? <Pause size={34} /> : <Play size={34} fill="currentColor" />}
          </div>
        </div>
        <header className="player-top">
          <Link className="icon-button" href={`/show/${show.id}`} aria-label="Back to details">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <strong>{show.title}</strong>
            <div className="muted">Episode {episode} · {episodePrice(episode) || "Free"} coins</div>
          </div>
        </header>
        <aside className="action-rail">
          <button className="icon-button" aria-label="Follow">
            <Bookmark size={20} />
          </button>
          <button className="icon-button" aria-label="Episode list" onClick={() => setEpisodeSheet(true)}>
            <List size={20} />
          </button>
          <Link className="icon-button" href="/recharge" aria-label="Recharge">
            <Coins size={20} />
          </Link>
          <button className="icon-button" aria-label="Share">
            <Share2 size={20} />
          </button>
        </aside>
        <footer className="player-bottom">
          <div className="tag-row">
            <span className="tag">{show.genre}</span>
            {locked ? <span className="tag">Locked</span> : <span className="tag">Now playing</span>}
          </div>
          <h1 className="rail-title" style={{ marginTop: 10 }}>
            Episode {episode}: {episode === show.freeEpisodes + 1 ? "The Door Closes" : "A choice changes everything"}
          </h1>
          <p className="muted">{locked ? "Unlock to continue this scene." : "A private choice starts to move in public."}</p>
          <div className="progress-track">
            <div className="progress-fill" style={{ "--progress": `${locked ? 0 : progress}%` } as React.CSSProperties} />
          </div>
        </footer>
      </section>
      {episodeSheet ? (
        <EpisodeSheet
          show={show}
          current={episode}
          onClose={() => setEpisodeSheet(false)}
          onLocked={(target) => {
            setEpisodeSheet(false);
            setLockSheet(true);
            window.history.replaceState(null, "", `/watch/${show.id}?episode=${target}`);
          }}
        />
      ) : null}
      {lockSheet ? (
        <LockSheet
          show={show}
          episode={episode}
          loggedIn={loggedIn}
          onLogin={() => {
            setLockSheet(false);
            setLoginSheet(true);
          }}
          onClose={() => setLockSheet(false)}
        />
      ) : null}
      {loginSheet ? (
        <LoginSheet
          onClose={() => setLoginSheet(false)}
          onSuccess={() => {
            setLoggedIn(true);
            setLoginSheet(false);
            setLockSheet(true);
          }}
        />
      ) : null}
    </main>
  );
}
