"use client";

import Link from "next/link";
import { useState } from "react";
import { X } from "lucide-react";
import { LaneHeader } from "@/components/variant-c/nav";

export default function LaneFollowingPage() {
  const [open, setOpen] = useState(true);
  return (
    <main className="c-shell">
      <LaneHeader active="Following" />
      <section className="c-section">
        <h1>Following</h1>
        <p className="c-muted">Sign in to sync followed dramas and continue watching across devices.</p>
        <button className="c-primary" onClick={() => setOpen(true)}>Log in</button>
      </section>
      {open ? (
        <div className="c-backdrop" role="dialog" aria-modal="true" aria-label="Log in">
          <section className="c-unlock">
            <div className="c-unlock-head">
              <div>
                <span>Welcome to ShortLane</span>
                <h2>Keep your list</h2>
              </div>
              <button className="c-icon-button" aria-label="Close" onClick={() => setOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <button className="c-primary wide">Continue with Google</button>
            <button className="c-secondary wide">Continue with Apple</button>
            <button className="c-secondary wide">Sign in with email</button>
            <Link className="c-secondary wide" href="/variant-c">Browse as guest</Link>
          </section>
        </div>
      ) : null}
    </main>
  );
}
