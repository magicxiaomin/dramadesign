import Link from "next/link";
import { BottomNav } from "@/components/bottom-nav";
import { CoverArt } from "@/components/show-card";
import { TopBar } from "@/components/topbar";
import { shows } from "@/lib/mock-data";

export default function LibraryPage() {
  const saved = shows.slice(0, 3);

  return (
    <main className="app-shell">
      <TopBar eyebrow="Library" title="Your dramas" />
      <section className="rail">
        <h2 className="rail-title">Continue watching</h2>
        {saved.map((show) => (
          <Link className="result-card" key={show.id} href={`/watch/${show.id}?episode=${show.progressEpisode ?? 1}`}>
            <CoverArt show={show} className="poster" />
            <div>
              <h3>{show.title}</h3>
              <div className="muted">Episode {show.progressEpisode ?? 1} · {show.episodes} total</div>
              <div className="progress-track" style={{ marginTop: 10 }}>
                <div className="progress-fill" style={{ "--progress": `${show.progressPercent ?? 18}%` } as React.CSSProperties} />
              </div>
            </div>
          </Link>
        ))}
      </section>
      <section className="panel" style={{ padding: 16, marginTop: 18 }}>
        <h2 className="rail-title">Wallet records</h2>
        <p className="muted">Unlocked episodes and coin history belong here in production. This prototype keeps the entry visible for UX planning.</p>
        <Link className="cta secondary" href="/recharge">Open wallet</Link>
      </section>
      <BottomNav active="Library" />
    </main>
  );
}
