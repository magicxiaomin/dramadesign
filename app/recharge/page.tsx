import Link from "next/link";
import { ArrowLeft, Check, Coins } from "lucide-react";
import { passPlan, rechargePlans } from "@/lib/mock-data";

export default function RechargePage() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <Link className="icon-button" href="/" aria-label="Back">
          <ArrowLeft size={20} />
        </Link>
        <div className="brand" style={{ flex: 1 }}>
          <span className="eyebrow">Wallet</span>
          <h1 className="title">Keep watching</h1>
        </div>
      </header>

      <section className="panel" style={{ padding: 16, display: "grid", gap: 8 }}>
        <div className="actions-row">
          <Coins color="var(--gold)" />
          <strong>120 coins available</strong>
        </div>
        <p className="muted">Purchases are mocked in this prototype. Production must show exact local price, tax, and renewal terms.</p>
      </section>

      <section className="rail">
        <h2 className="rail-title">Recommended pass</h2>
        <article className="plan-card featured">
          <div className="rail-header">
            <strong>{passPlan.label}</strong>
            <strong>{passPlan.price}</strong>
          </div>
          {passPlan.benefits.map((benefit) => (
            <div className="actions-row" key={benefit}>
              <Check size={16} color="var(--cyan)" />
              <span className="muted">{benefit}</span>
            </div>
          ))}
          <Link className="cta" href="/watch/midnight-contract?episode=5&unlocked=1">Start pass</Link>
        </article>
      </section>

      <section className="rail">
        <h2 className="rail-title">Coin packs</h2>
        <div style={{ display: "grid", gap: 10 }}>
          {rechargePlans.map((plan) => (
            <article className={`plan-card ${plan.featured ? "featured" : ""}`} key={plan.id}>
              <div className="rail-header">
                <div>
                  <strong>{plan.label}</strong>
                  <div className="muted">{plan.coins} coins + {plan.bonus} bonus</div>
                </div>
                <strong>{plan.price}</strong>
              </div>
              <Link className="cta secondary" href="/watch/midnight-contract?episode=5&unlocked=1">
                Mock purchase
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
