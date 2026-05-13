"use client";

import Link from "next/link";
import { X } from "lucide-react";
import type { LaneStory } from "@/lib/variant-c-data";

export function LaneUnlock({ story, episode, onClose }: { story: LaneStory; episode: number; onClose: () => void }) {
  return (
    <div className="c-backdrop" role="dialog" aria-modal="true" aria-label="Unlock episode">
      <section className="c-unlock">
        <div className="c-unlock-head">
          <div>
            <span>Preview ended</span>
            <h2>EP {episode}</h2>
          </div>
          <button className="c-icon-button" aria-label="Close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <p>{story.title} continues after the free preview. Unlocks are mocked here and must show exact price in production.</p>
        <div className="c-unlock-grid">
          <span>Balance 160</span>
          <span>Cost 45 coins</span>
        </div>
        <Link className="c-primary wide" href={`/variant-c/watch/${story.id}?episode=${episode}&unlocked=1`}>
          Unlock episode
        </Link>
        <Link className="c-secondary wide" href="/variant-c/top-up">
          Top up first
        </Link>
      </section>
    </div>
  );
}
