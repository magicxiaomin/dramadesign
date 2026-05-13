"use client";

import Link from "next/link";
import { Lock, Play, UserRound, X } from "lucide-react";
import { episodePrice, getEpisodes, type Show } from "@/lib/mock-data";

function Sheet({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="sheet-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <section className="sheet">
        <div className="sheet-header">
          <h2 className="rail-title">{title}</h2>
          <button className="icon-button" aria-label="Close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

export function EpisodeSheet({
  show,
  current,
  onClose,
  onLocked,
}: {
  show: Show;
  current: number;
  onClose: () => void;
  onLocked: (episode: number) => void;
}) {
  const episodes = getEpisodes(show).slice(0, 24);

  return (
    <Sheet title="Episodes" onClose={onClose}>
      <p className="muted">Free episodes are ready to play. Locked episodes keep the coin cost visible before playback.</p>
      <div className="episode-grid">
        {episodes.map((episode) => {
          const locked = episode.number > show.freeEpisodes;
          if (locked) {
            return (
              <button
                key={episode.number}
                className="episode-button locked"
                onClick={() => onLocked(episode.number)}
                aria-label={`Episode ${episode.number} locked`}
              >
                <Lock size={14} />
                {episode.number}
              </button>
            );
          }
          return (
            <Link
              key={episode.number}
              className={`episode-button ${episode.number === current ? "active" : ""}`}
              href={`/watch/${show.id}?episode=${episode.number}`}
            >
              {episode.number}
            </Link>
          );
        })}
      </div>
    </Sheet>
  );
}

export function LockSheet({
  show,
  episode,
  loggedIn,
  onLogin,
  onClose,
}: {
  show: Show;
  episode: number;
  loggedIn: boolean;
  onLogin: () => void;
  onClose: () => void;
}) {
  const price = episodePrice(episode);

  return (
    <Sheet title={`Episode ${episode} is locked`} onClose={onClose}>
      <div className="panel" style={{ padding: 14, display: "grid", gap: 10 }}>
        <div className="actions-row">
          <span className="tag">Balance 120</span>
          <span className="tag">{price} coins</span>
          <span className="tag">{show.title}</span>
        </div>
        <p className="muted">
          Unlock this episode once and keep it in your library. Auto-unlock stays off until you turn it on.
        </p>
        {!loggedIn ? (
          <button className="cta" onClick={onLogin}>
            <UserRound size={18} />
            Sign in to unlock
          </button>
        ) : (
          <Link className="cta" href={`/watch/${show.id}?episode=${episode}&unlocked=1`}>
            <Play size={18} fill="currentColor" />
            Unlock with {price} coins
          </Link>
        )}
        <Link className="cta secondary" href={`/recharge?show=${show.id}&episode=${episode}`}>
          Get coins or pass
        </Link>
      </div>
    </Sheet>
  );
}

export function LoginSheet({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  return (
    <Sheet title="Keep your progress" onClose={onClose}>
      <div style={{ display: "grid", gap: 10 }}>
        <p className="muted">Sign in to sync progress, save unlocked episodes, and keep your watchlist.</p>
        <button className="cta" onClick={onSuccess}>Continue with Google</button>
        <button className="cta secondary" onClick={onSuccess}>Continue with email</button>
        <button className="cta secondary" onClick={onClose}>Browse as guest</button>
      </div>
    </Sheet>
  );
}
