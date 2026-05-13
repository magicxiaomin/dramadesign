import Link from "next/link";
import { ArrowLeft, Coins } from "lucide-react";
import { lanePacks } from "@/lib/variant-c-data";

export default function LaneTopUpPage() {
  return (
    <main className="c-shell">
      <header className="c-simple-top">
        <Link className="c-icon-button" href="/variant-c" aria-label="Back">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <span>Web bonus</span>
          <h1>Top up for episodes</h1>
        </div>
      </header>
      <section className="c-section">
        <div className="c-balance">
          <Coins color="#ffd75a" />
          <strong>160 coins available</strong>
        </div>
        <p className="c-muted">Purchases are mocked. Production must show exact local price, taxes, renewal terms, and refund path.</p>
      </section>
      <section className="c-section">
        {lanePacks.map((pack) => (
          <article className={`c-pack ${pack.featured ? "featured" : ""}`} key={pack.id}>
            <div>
              <h2>{pack.label}</h2>
              <p>{pack.coins} coins + {pack.bonus} bonus</p>
            </div>
            <strong>{pack.price}</strong>
            <Link className="c-primary wide" href="/variant-c/watch/skyline-odd-job?episode=5&unlocked=1">Mock purchase</Link>
          </article>
        ))}
      </section>
    </main>
  );
}
