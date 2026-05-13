import Link from "next/link";
import { Coins, Search } from "lucide-react";

export function TopBar({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="title">{title}</h1>
      </div>
      <div className="actions-row">
        <Link className="coin-pill" href="/recharge" aria-label="Wallet balance">
          <Coins size={18} />
          120
        </Link>
        <Link className="icon-button" href="/search" aria-label="Search">
          <Search size={20} />
        </Link>
      </div>
    </header>
  );
}
