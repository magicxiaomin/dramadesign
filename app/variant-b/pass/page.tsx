import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { variantPasses } from "@/lib/variant-b-data";

export default function VariantBPassPage() {
  return (
    <main className="b-shell no-nav">
      <header className="b-pass-head">
        <Link className="b-icon-button" href="/variant-b" aria-label="Back">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <span className="b-row-kicker">Catalog access</span>
          <h1>Keep the story open</h1>
        </div>
      </header>
      <section className="b-balance-card">
        <strong>80 coins</strong>
        <p>Prototype B uses mock plans. Production must show local price, taxes, renewal terms, and cancellation path.</p>
      </section>
      <section className="b-section">
        {variantPasses.map((plan) => (
          <article className={`b-plan ${plan.featured ? "featured" : ""}`} key={plan.id}>
            <div className="b-section-head">
              <h2>{plan.label}</h2>
              <strong>{plan.price}</strong>
            </div>
            <p>{plan.detail}</p>
            <div className="b-meta-line">
              <Check size={16} />
              <span>Transparent unlock history</span>
            </div>
            <Link className="b-primary wide" href="/variant-b/watch/after-the-veil?episode=7&unlocked=1">
              Mock purchase
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
