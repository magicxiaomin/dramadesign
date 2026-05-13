import Link from "next/link";
import { Search } from "lucide-react";

export function LaneHeader({ active }: { active: string }) {
  const tabs = [
    { href: "/variant-c", label: "Discover" },
    { href: "/variant-c/following", label: "Following" },
    { href: "/variant-c/browse", label: "Browse" },
    { href: "/variant-c/resources", label: "Resources" },
  ];

  return (
    <header className="c-header">
      <Link className="c-search-link" href="/variant-c/search">
        <Search size={18} />
        <span>Search what you want</span>
      </Link>
      <nav className="c-nav" aria-label="ShortLane navigation">
        {tabs.map((tab) => (
          <Link className={active === tab.label ? "active" : ""} href={tab.href} key={tab.href}>
            {tab.label}
          </Link>
        ))}
        <span className="c-lang">EN</span>
      </nav>
    </header>
  );
}

export function AppOpenStrip() {
  return (
    <section className="c-open-strip">
      <div>
        <strong>Keep watching anywhere</strong>
        <span>Install this PWA for faster return visits.</span>
      </div>
      <Link href="/variant-c/top-up">Open</Link>
    </section>
  );
}
