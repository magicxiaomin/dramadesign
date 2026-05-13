"use client";

import Link from "next/link";
import { Lock, X } from "lucide-react";
import type { VariantStory } from "@/lib/variant-b-data";

export function UnlockDrawer({ story, episode, onClose }: { story: VariantStory; episode: number; onClose: () => void }) {
  return (
    <div className="b-drawer-backdrop" role="dialog" aria-modal="true" aria-label="Episode locked">
      <section className="b-drawer">
        <div className="b-drawer-head">
          <div>
            <span className="b-row-kicker">Episode locked</span>
            <h2>EP {episode}</h2>
          </div>
          <button className="b-icon-button" aria-label="Close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="b-lock-panel">
          <Lock size={24} />
          <p>
            {story.title} continues after the free preview. Unlock this episode or start a catalog pass to keep watching.
          </p>
          <div className="b-meta-line">
            <span>Balance 80</span>
            <span>Cost 36 coins</span>
          </div>
        </div>
        <Link className="b-primary wide" href={`/variant-b/pass?story=${story.id}&episode=${episode}`}>
          View pass options
        </Link>
        <Link className="b-secondary wide" href={`/variant-b/watch/${story.id}?episode=${episode}&unlocked=1`}>
          Unlock with 36 coins
        </Link>
      </section>
    </div>
  );
}
