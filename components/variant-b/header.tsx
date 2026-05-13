import Link from "next/link";
import { Search } from "lucide-react";

export function VariantHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className={`b-header ${compact ? "compact" : ""}`}>
      <Link href="/variant-b" className="b-logo" aria-label="SceneFlow home">
        <span className="b-logo-mark">S</span>
        <span>SceneFlow</span>
      </Link>
      <nav className="b-nav" aria-label="Prototype B navigation">
        <Link href="/variant-b">Home</Link>
        <Link href="/variant-b/browse">Genre</Link>
        <Link href="/variant-b/search" aria-label="Search">
          <Search size={20} />
        </Link>
      </nav>
    </header>
  );
}
