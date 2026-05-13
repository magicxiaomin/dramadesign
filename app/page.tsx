import Link from "next/link";
import { Play } from "lucide-react";
import { BottomNav } from "@/components/bottom-nav";
import { HeroShowCard, ShowRail } from "@/components/show-card";
import { TopBar } from "@/components/topbar";
import { shows } from "@/lib/mock-data";

export default function HomePage() {
  const continueShow = shows[0];

  return (
    <main className="app-shell">
      <TopBar eyebrow="NightDrama" title="Watch in minutes" />

      <Link className="continue-card" href={`/watch/${continueShow.id}?episode=${continueShow.progressEpisode}`}>
        <div className="rail-header">
          <div>
            <strong>Continue watching</strong>
            <div className="muted">
              {continueShow.title} · Episode {continueShow.progressEpisode}
            </div>
          </div>
          <Play size={22} fill="currentColor" />
        </div>
        <div className="progress-track" aria-label="Watch progress">
          <div className="progress-fill" style={{ "--progress": `${continueShow.progressPercent}%` } as React.CSSProperties} />
        </div>
      </Link>

      <HeroShowCard show={shows[1]} />
      <ShowRail title="Trending now" shows={shows.filter((show) => show.trending)} />
      <ShowRail title="Free first episodes" shows={shows} />
      <BottomNav active="Home" />
    </main>
  );
}
